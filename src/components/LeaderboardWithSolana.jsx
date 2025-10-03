// src/components/LeaderboardWithSolana.jsx
import { useEffect, useState, useRef } from "react";
import { Connection, PublicKey, clusterApiUrl } from "@solana/web3.js";
import JackFart from "./JackFart.jsx";

/**
 * Leaderboard connecté à Solana (getTokenLargestAccounts + infos)
 *
 * Props:
 *  - mintAddress (string) : adresse du mint SPL (obligatoire)
 *  - rpc (string) : optional RPC URL (default: public mainnet-beta)
 *  - topN (number) : combien d'entrées afficher (default 10)
 *  - pollMs (number) : fréquence de mise à jour (default 15000)
 */
export default function LeaderboardWithSolana({
  mintAddress,
  rpc = clusterApiUrl("mainnet-beta"),
  topN = 10,
  pollMs = 15000,
}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fartSignal, setFartSignal] = useState(0);
  const connRef = useRef(null);
  const lastSignaturesRef = useRef(new Set());

  useEffect(() => {
    if (!mintAddress) {
      console.error("LeaderboardWithSolana: mintAddress manquant");
      return;
    }

    connRef.current = new Connection(rpc, "confirmed");

    let mounted = true;
    async function update() {
      try {
        setLoading(true);
        const mintPub = new PublicKey(mintAddress);

        // 1) récupérer les plus gros comptes token (token accounts holding this mint)
        // getTokenLargestAccounts renvoie token accounts (pubkey, amount)
        const largest = await connRef.current.getTokenLargestAccounts(mintPub);
        // largest.value = [{ address, amount }, ...]
        const slice = largest.value.slice(0, Math.max(topN * 2, 20)); // prendre un peu plus pour filtrer
        const accounts = slice.map((s) => new PublicKey(s.address));

        // 2) pour chaque account, récupérer parsed account info pour trouver owner et balance
        const infos = await Promise.all(
          accounts.map((a) => connRef.current.getParsedAccountInfo(a))
        );

        // 3) récupérer decimals du mint pour convertir amounts
        const mintInfo = await connRef.current.getParsedAccountInfo(mintPub);
        // fallback decimals
        let decimals = 0;
        try {
          decimals =
            mintInfo.value?.data?.parsed?.info?.decimals ??
            mintInfo.value?.data?.parsed?.info?.tokenAmount?.decimals ??
            0;
        } catch (e) {
          decimals = 0;
        }

        // 4) construire liste { owner, balance, accountPubkey }
        const data = [];
        for (let i = 0; i < infos.length; i++) {
          const inf = infos[i];
          if (!inf || !inf.value || !inf.value.data) continue;
          const parsed = inf.value.data.parsed;
          // parsed.data.info.owner is owner wallet
          let owner =
            parsed?.info?.owner ??
            parsed?.info?.tokenAmount?.uiAmountString ??
            null;
          // balance from parsed.info.tokenAmount.amount or uiAmount
          const amountRaw = parsed?.info?.tokenAmount?.amount;
          const uiAmount = parsed?.info?.tokenAmount?.uiAmount;
          const balance =
            typeof uiAmount === "number"
              ? uiAmount
              : amountRaw
              ? Number(amountRaw) / Math.pow(10, decimals || 0)
              : 0;
          data.push({
            owner,
            balance,
            account: accounts[i].toBase58(),
          });
        }

        // 5) agrégation & tri
        const filtered = data
          .filter((d) => d.owner && d.balance > 0)
          .sort((a, b) => b.balance - a.balance)
          .slice(0, topN);

        if (mounted) {
          setRows(filtered);
          setLoading(false);
        }
      } catch (e) {
        console.error("Erreur fetch leaderboard Solana:", e);
        if (mounted) {
          setLoading(false);
        }
      }
    }

    // initial + interval
    update();
    const t = setInterval(update, pollMs);
    return () => {
      mounted = false;
      clearInterval(t);
    };
  }, [mintAddress, rpc, topN, pollMs]);

  // pour déclencher Jack quand un nouveau transfert se produit,
  // on observe des mises à jour simples : si la top1 change -> pet
  const prevTopRef = useRef(null);
  useEffect(() => {
    if (!rows || rows.length === 0) return;
    const top = rows[0]?.owner ?? null;
    if (prevTopRef.current && top && prevTopRef.current !== top) {
      // top holder changed -> treat as event
      setFartSignal((s) => s + 1);
    }
    prevTopRef.current = top;
  }, [rows]);

  // helpers
  const short = (a) => (a ? `${a.slice(0, 6)}…${a.slice(-4)}` : "—");
  const fmt = (n) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n || 0);

  return (
    <section id="leaderboard" className="container-xl section">
      <h2 className="font-display text-5xl text-pumpkin text-center mb-12 flex items-center justify-center gap-2">
        Leaderboard
        <img src="/assets/tropheejack.png" alt="Trophy" className="w-12 h-16" />
      </h2>

      <div className="grid md:grid-cols-[1fr_auto] gap-12 items-center justify-center">
        <div className="overflow-x-auto shadow-xl rounded-lg border-4 border-pumpkin bg-black/60 backdrop-blur-md max-w-2xl">
          <table className="w-full text-left font-bold text-lg">
            <thead>
              <tr className="bg-pumpkin text-black text-xl">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Wallet</th>
                <th className="py-3 px-4">Holdings</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="py-6 px-4" colSpan={3}>
                    Loading…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td className="py-6 px-4" colSpan={3}>
                    No holders found (maybe this token has no accounts).
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr
                    key={r.owner + i}
                    className={`${
                      i % 2 === 0 ? "bg-black/30" : "bg-green-900/20"
                    } hover:bg-green-600/20 transition`}
                  >
                    <td
                      className={`py-3 px-4 ${
                        i === 0
                          ? "text-yellow-400"
                          : i === 1
                          ? "text-gray-300"
                          : i === 2
                          ? "text-orange-500"
                          : "text-pumpkin"
                      }`}
                    >
                      {i + 1}
                    </td>
                    <td className="py-3 px-4 text-gray-200">{short(r.owner)}</td>
                    <td className="py-3 px-4 text-green-400 drop-shadow-[0_0_6px_#00ff00]">
                      {fmt(r.balance)} $FART
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center items-center">
          <JackFart fartSignal={fartSignal} />
        </div>
      </div>
    </section>
  );
}

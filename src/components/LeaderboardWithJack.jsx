// src/components/LeaderboardWithJack.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import JackFart from "./JackFart.jsx";

// Util: formatages
const short = (a) => (a ? `${a.slice(0, 6)}…${a.slice(-4)}` : "—");
const fmt = (n) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n || 0);

/**
 * Leaderboard + Jack connecté sur un token SPL (via Helius si disponible).
 * Props:
 *   - mintAddress: adresse du mint SPL
 *   - topN: nb d’entrées à afficher (default 10)
 *   - pollMs: fréquence de polling (default 6000ms)
 */
export default function LeaderboardWithJack({
  mintAddress = "DezXAZ8z7PnrnRJjz3wXBoRgiXCa6xgYHtojmq1MYojX", // BONK par défaut
  topN = 10,
  pollMs = 6000,
}) {
  const apiKey = import.meta.env.VITE_HELIUS_API_KEY || "";
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fartSignal, setFartSignal] = useState(0); // ↗ on incrémente pour déclencher Jack
  const lastSigRef = useRef(null);

  // --- Fetch des transferts via Helius (Enhanced API) ---
  const canUseHelius = useMemo(() => Boolean(apiKey && apiKey.length > 10), [apiKey]);

  async function fetchTransfersHelius() {
    // Docs Helius "Enhanced transactions"
    // NB: cette route renvoie les txs où le MINT apparaît dans les accounts/ix (suffisant pour la plupart des transferts SPL)
    const url = `https://api.helius.xyz/v0/addresses/${mintAddress}/transactions?api-key=${apiKey}&limit=120`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Helius error ${res.status}`);
    const list = await res.json();

    // Si on a déjà un "dernier" sig, on ne traite que les nouvelles
    let newTxs = list;
    if (lastSigRef.current) {
      const idx = list.findIndex((t) => t.signature === lastSigRef.current);
      newTxs = idx > -1 ? list.slice(0, idx) : list;
    }
    if (list[0]?.signature) lastSigRef.current = list[0].signature;

    // Extraire uniquement les transferts de notre mint
    const transfers = [];
    for (const tx of list) {
      const tts = tx.tokenTransfers || [];
      for (const tt of tts) {
        if (tt.mint === mintAddress) {
          transfers.push({
            sig: tx.signature,
            ts: tx.timestamp,
            from: tt.fromUserAccount || tt.fromTokenAccount,
            to: tt.toUserAccount || tt.toTokenAccount,
            amount: Number(tt.tokenAmount || 0),
          });
        }
      }
    }

    // Détection d'événements (nouveaux transferts)
    let newEvents = 0;
    if (newTxs.length) {
      for (const tx of newTxs) {
        const tts = tx.tokenTransfers || [];
        if (tts.some((tt) => tt.mint === mintAddress)) newEvents++;
      }
    }
    if (newEvents > 0) setFartSignal((n) => n + 1);

    // Agrégation des holdings approximatifs à partir des transferts (vue "relative")
    const bal = new Map(); // addr -> total
    for (const tr of transfers) {
      if (tr.from) bal.set(tr.from, (bal.get(tr.from) || 0) - tr.amount);
      if (tr.to) bal.set(tr.to, (bal.get(tr.to) || 0) + tr.amount);
    }

    const agg = Array.from(bal.entries())
      .map(([addr, amount]) => ({ addr, amount }))
      .filter((r) => r.amount > 0)
      .sort((a, b) => b.amount - a.amount)
      .slice(0, topN);

    setRows(agg);
    setLoading(false);
  }

  // --- Mode démo (sans API) ---
  function fakeTick() {
    // on simule des transferts pour animer le leaderboard
    setRows((prev) => {
      const base = prev.length ? prev : [
        { addr: "0x1234...ABCD", amount: 120000 },
        { addr: "0x5678...EFGH", amount: 98500 },
        { addr: "0x9ABC...IJKL", amount: 77200 },
        { addr: "0x1111...AAAA", amount: 65300 },
        { addr: "0x2222...BBBB", amount: 53800 },
        { addr: "0x3333...CCCC", amount: 44700 },
        { addr: "0x4444...DDDD", amount: 39500 },
        { addr: "0x5555...EEEE", amount: 28900 },
        { addr: "0x6666...FFFF", amount: 22400 },
        { addr: "0x7777...GGGG", amount: 19700 },
      ];
      // pick random wallet and add random amount
      const idx = Math.floor(Math.random() * base.length);
      const bump = Math.floor(200 + Math.random() * 1200);
      const next = base.map((r, i) => (i === idx ? { ...r, amount: r.amount + bump } : r));
      return next.sort((a, b) => b.amount - a.amount);
    });
    setFartSignal((n) => n + 1); // 💥 déclenche Jack
    setLoading(false);
  }

  useEffect(() => {
    let t;
    (async () => {
      try {
        if (canUseHelius) await fetchTransfersHelius();
        else fakeTick(); // première passe
      } catch (e) {
        console.warn("Fetch failed, switch to demo mode:", e);
        fakeTick();
      }
      t = setInterval(async () => {
        try {
          if (canUseHelius) await fetchTransfersHelius();
          else fakeTick();
        } catch (e) {
          console.warn("Polling failed:", e);
          fakeTick();
        }
      }, pollMs);
    })();
    return () => clearInterval(t);
  }, [canUseHelius, mintAddress, pollMs]);

  return (
    <section id="leaderboard" className="container-xl section">
      <h2 className="font-display text-5xl text-pumpkin text-center mb-12 flex items-center justify-center gap-2">
        Leaderboard
        <img src="/assets/tropheejack.png" alt="Trophy" className="w-12 h-16" />
      </h2>

      <div className="grid md:grid-cols-[1fr_auto] gap-12 items-center justify-center">
        {/* Tableau */}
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
                <tr><td className="py-6 px-4" colSpan={3}>Loading…</td></tr>
              ) : rows.length === 0 ? (
                <tr><td className="py-6 px-4" colSpan={3}>No data yet.</td></tr>
              ) : (
                rows.map((r, i) => (
                  <tr
                    key={r.addr}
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
                    <td className="py-3 px-4 text-gray-200">{short(r.addr)}</td>
                    <td className="py-3 px-4 text-green-400 drop-shadow-[0_0_6px_#00ff00]">
                      {fmt(r.amount)} $FART
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {!canUseHelius && (
            <div className="p-3 text-xs text-gray-300 bg-black/40 border-t border-white/10">
              Dev mode: ajoute une clé <code>VITE_HELIUS_API_KEY</code> pour basculer sur les vrais transferts.
            </div>
          )}
        </div>

        {/* Jack animé, qui pète sur les évènements */}
        <div className="flex justify-center items-center">
          <JackFart fartSignal={fartSignal} />
        </div>
      </div>
    </section>
  );
}

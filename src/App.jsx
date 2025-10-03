import { motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Badge from './components/Badge.jsx'
import Progress from './components/Progress.jsx'
import Accordion from './components/Accordion.jsx'
import Donut from './components/Donut.jsx'
import { FaTelegramPlane, FaTwitter, FaDiscord } from 'react-icons/fa'
import LeaderboardWithJack from "./components/LeaderboardWithJack.jsx"
import LeaderboardWithSolana from "./components/LeaderboardWithSolana.jsx";
<LeaderboardWithSolana mintAddress="DezXAZ8z7PnrnRJjz3wXBoRgiXCa6xgYHtojmq1MYojX" />



export default function App(){
  return (
    <div className="min-h-screen">
      <header className="relative bg-hero-gradient">
        <Navbar />
        <div className="container-xl section flex flex-col items-center text-center">
          <motion.img src="/assets/jackfarthero.png" alt="JackFart mascot"
            className="w-28 md:w-40"
            animate={{ scale: [1, 1.06, 1], rotate: [0, -2, 2, 0] }}
            transition={{ repeat: Infinity, duration: 4 }} />
          <h1 className="mt-4 text-5xl md:text-6xl font-display text-pumpkin drop-shadow">FARTCOIN</h1>
          <p className="mt-3 text-[color:#00FF7F] font-semibold text-lg md:text-xl">The ghostly gassy pumpkin on the blockchain 💨</p>
          <p className="mt-2 max-w-2xl text-gray-300">Every transaction unleashes a spectral fart. The more the community trades, the bigger the pumpkin grows.</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <span className="badge">🎃 Meme-first</span>
            <span className="badge">👻 Community-powered</span>
            <span className="badge">🌐 Chain-agnostic</span>
            <span className="badge">💨 Pure fun</span>
          </div>
          <a href="#community" className="btn btn-primary mt-8">👻 Join the Community</a>
        </div>
      </header>

      {/* ✅ Nouveau Leaderboard connecté à Solana */}
      <LeaderboardWithJack mintAddress="DezXAZ8z7PnrnRJjz3wXBoRgiXCa6xgYHtojmq1MYojX" /> 
      {/* Ici c’est BONK, change par ton futur token */}

      <section className="container-xl section grid md:grid-cols-3 gap-5">
        {/* Fart Power */}
        <div className="card bg-black/40 border border-pumpkin/40 p-6 rounded-xl">
          <div className="text-sm text-gray-400">Jack’s gassy power</div>
          <div className="mt-2 font-display text-3xl text-pumpkin">Fart Overload 💨</div>
          <div className="mt-3"><Progress value={90} /></div>
          <div className="mt-2 text-xs text-gray-400">
            Every fart echoes on the blockchain. The stink is spreading fast.
          </div>
        </div>

        {/* Pumpkin Growth */}
        <div className="card bg-black/40 border border-pumpkin/40 p-6 rounded-xl">
          <div className="text-sm text-gray-400">Pumpkin growth</div>
          <div className="mt-2 font-display text-3xl text-pumpkin">Chunky & Spooky 🎃</div>
          <div className="mt-3"><Progress value={70} /></div>
          <div className="mt-2 text-xs text-gray-400">
            Jack’s pumpkin army is swelling. More trades, bigger laughs.
          </div>
        </div>

        {/* Ghostly Vibes */}
        <div className="card bg-black/40 border border-pumpkin/40 p-6 rounded-xl">
          <div className="text-sm text-gray-400">Spectral vibes</div>
          <div className="mt-2 font-display text-3xl text-pumpkin">Haunting Strong 👻</div>
          <div className="mt-3"><Progress value={78} /></div>
          <div className="mt-2 text-xs text-gray-400">
            The community’s spirit is unbreakable. Ghosts, memes & fart energy unite.
          </div>
        </div>
      </section>

      <section id="about" className="container-xl section grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display text-4xl text-pumpkin">About JACKFART</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Deep in the blockchain, a haunted pumpkin feeds on market gas.
            Each trade releases its spectral breeze. Laughs are mandatory; financial advice is not.
            $FARTCOIN is a lighthearted, community-first meme project. Site vitrine only — join the vibe, share memes, and have fun.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="card">💨 <b>Transactions = gas</b><br/><span className="text-gray-300 text-sm">Lore-first narrative that grows with the community.</span></div>
            <div className="card">👥 <b>Fair & playful</b><br/><span className="text-gray-300 text-sm">No promises. Just memes, art, and spooky fun.</span></div>
          </div>
        </div>
        <div className="flex justify-center">
          <img src="/assets/jackfartabout.png" className="w-[420px]" alt="JackFart Assets" />
        </div>
      </section>

      <section id="tokenomics" className="section bg-[color:#4B0082]/30 ">
        <div className="container-xl grid md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center order-1 md:order-none">
            <img 
              src="/assets/jackfartoke.png" 
              alt="JackFart Tokenomics Donut" 
              className="w-80 h-80 object-contain"
            />
          </div>
          <div>
            <h2 className="font-display text-4xl text-[color:#00FF7F]">
              💨 JackFart-nomics 🎃
            </h2>
            <div className="grid gap-3 mt-6">
              <div className="card">
                <b>💨 50%</b> Farts launched on the blockchain
              </div>
              <div className="card">
                <b>🎃 30%</b> Pumpkin madness & spooky rewards
              </div>
              <div className="card">
                <b>👻 15%</b> Meme magic & spectral marketing
              </div>
              <div className="card">
                <b>🛠 5%</b> Jack’s secret fart laboratory
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="container-xl section py-16"> 
        <h2 className="font-display text-5xl text-center text-pumpkin mb-12">
          🎃 JackFart Roadmap 💨
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: "/assets/jackfartmascot.png", title: "Phase 1 – The First Fart", desc: "Website launch, spooky branding, first memes, and community onboarding." },
            { icon: "/assets/jackcommunity.png", title: "Phase 2 – Pumpkin Awakening", desc: "Community pushes, partnerships, first listings, and meme contests." },
            { icon: "/assets/jackfarthero.png", title: "Phase 3 – Spooky Storm", desc: "Collabs, special NFTs, spooky artworks, and first community events." },
            { icon: "/assets/tropheejack.png", title: "Phase 4 – Fart Domination", desc: "Massive adoption, gamification (fart mini-games), leaderboard, and multi-chain expansion." }
          ].map((s, i) => (
            <div key={i} className="card bg-black/40 border border-pumpkin/40 rounded-xl p-6 shadow-lg hover:shadow-pumpkin/40 transition">
              <div className="flex justify-center mb-4">
                <img src={s.icon} alt={s.title} className="w-16 h-20 object-contain"/>
              </div>
              <div className="text-xl font-bold text-[#00FF7F] hover:text-[#00FF7F]/80 transition">{s.title}</div>
              <div className="text-gray-300 text-sm mt-2">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="section bg-[color:#4B0082]/30 ">
        <div className="container-xl">
          <h2 className="font-display text-4xl text-[color:#00FF7F]">FAQ</h2>
          <div className="mt-6">
            <Accordion items={[
              { q: 'Is there a presale or buy button?', a: 'No. This is a showcase site (site vitrine) for fun and community vibes only.' },
              { q: 'Which chain are you on?', a: 'Chain-agnostic lore for now. The pumpkin loves all chains equally.' },
              { q: 'Is this financial advice?', a: 'Nope. $FARTCOIN is about memes, art and laughter — nothing more.' },
              { q: 'How can I contribute?', a: 'Join the community, share memes, and suggest lore ideas. Spooky fan art welcome!' },
            ]}/>
          </div>
        </div>
      </section>

      <section id="community" className="container-xl section text-center items-center container-xl section flex flex-col items-center text-center">
        <motion.img src="/assets/jackcommunity.png" alt="JackFart mascot"
            className="w-42 md:w-60"
            animate={{ scale: [1, 1.06, 1], rotate: [0, -2, 2, 0] }}
            transition={{ repeat: Infinity, duration: 4 }} />
        <p className="text-gray-300 mt-2">Hold tight : every fart from Jack echoes on the blockchain. Come share memes, chaos, and spectral vibes.</p>
        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <a href="https://t.me/yourchannel" className="btn btn-primary">Telegram</a>
          <a href="https://twitter.com/yourhandle" className="btn btn-ghost">Twitter / X</a>
          <a href="https://discord.gg/yourinvite" className="btn btn-ghost">Discord</a>
        </div>
      </section>

      <footer className="section bg-black/60 border-t border-white/10">
        <div className="container-xl text-center text-gray-400 text-sm">
          <p>⚠️ $FARTCOIN is a community meme project — entertainment only. Not financial advice.</p>
          <p className="mt-1">© {new Date().getFullYear()} JackFart. All pets reserved.</p>
        </div>
      </footer>
    </div>
  )
}

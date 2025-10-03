export default function Navbar(){
  return (
    <nav className="container-xl py-4 flex items-center justify-between">
      <a href="#" className="flex items-center gap-3">
        <img src="/assets/jackfartmascot.png" className="w-20 h-20" alt="JackFart" />
        <span className="font-display text-xl text-pumpkin">JACKFART</span>
      </a>
      <div className="hidden md:flex gap-6 text-sm text-gray-300">
        <a href="#about" className="hover:text-white">About</a>
        <a href="#tokenomics" className="hover:text-white">Tokenomics</a>
        <a href="#roadmap" className="hover:text-white">Roadmap</a>
        <a href="#faq" className="hover:text-white">FAQ</a>
        <a href="#community" className="hover:text-white">Community</a>
      </div>
      <a href="#community" className="btn btn-primary">👻 Join</a>
    </nav>
  )
}


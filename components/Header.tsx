import Link from 'next/link'

export default function Header(){
  return (
    <header className="bg-black/60 backdrop-blur sticky top-0 z-50 border-b border-white/5">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-4">
          <div className="w-40 h-12 rounded-md bg-gradient-to-br from-[#2b1b10] to-[#462d19] flex items-center justify-center text-yellow-400 font-bold">Seu logo</div>
        </div>
        <nav className="hidden md:block">
          <ul className="flex gap-6 text-gray-300">
            <li><a href="#home">Início</a></li>
            <li><a href="#cardapio">Cardápio</a></li>
            <li><a href="#bebidas">Bebidas</a></li>
            <li><a href="#happyhour">Happy Hour</a></li>
            <li><a href="#depoimentos">Depoimentos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#reserva" className="bg-green-700 hover:bg-green-600 text-white px-4 py-2 rounded-full">Reservar Mesa</a>
          <a href="https://wa.me/5549989061106" target="_blank" rel="noreferrer" className="bg-[#25D366] p-3 rounded-full text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M20.52 3.48A11.9 11.9 0 0012 0C5.37 0 .01 4.92.01 11.01c0 1.93.5 3.78 1.45 5.39L0 24l7.02-1.84A11.9 11.9 0 0012 22c6.63 0 12-4.92 12-10.99 0-2.95-1.12-5.66-3.48-7.53z"/>
            </svg>
          </a>
        </div>
      </div>
    </header>
  )
}

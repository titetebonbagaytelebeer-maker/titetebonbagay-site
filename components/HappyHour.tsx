export default function HappyHour(){
  return (
    <section id="happyhour" className="my-8 p-6 rounded-xl bg-gradient-to-r from-[#072511]/30 to-transparent border border-white/5">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl text-yellow-500">🍻 Happy Hour</h3>
          <p className="text-gray-300">Todos os dias — 18h às 20h</p>
          <p className="text-gray-400 mt-1">Promoções especiais de chope e porções.</p>
        </div>
        <div>
          <a href="#cardapio" className="bg-green-700 px-4 py-2 rounded-full text-white">Ver Promoções</a>
        </div>
      </div>
    </section>
  )
}

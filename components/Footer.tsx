export default function Footer(){
  return (
    <footer className="mt-12 border-t border-white/5 bg-black/30">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-24 h-10 rounded bg-gradient-to-br from-[#2b1b10] to-[#462d19] flex items-center justify-center text-yellow-400 font-bold">Logo</div>
          <div>
            <strong>Titete_Bonbagay</strong>
            <p className="text-gray-300 text-sm">Rua Paulo Pasquali, 345 — Efapi — Chapecó - SC</p>
          </div>
        </div>
        <div className="text-gray-300">© {new Date().getFullYear()} Titete_Bonbagay. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

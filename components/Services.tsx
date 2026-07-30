export default function Services(){
  const items = [
    {icon:'🍺',title:'Chope e Cervejas',desc:'Chope sempre gelado e cervejas nacionais e importadas.'},
    {icon:'🥃',title:'Carta de Cachaças',desc:'Grande variedade de cachaças artesanais.'},
    {icon:'🍟',title:'Porções',desc:'Batatas fritas, banana frita, salgados, petiscos e porções generosas.'},
    {icon:'🍽',title:'Prato Executivo',desc:'Pratos do dia a partir de R$30.'}
  ]
  return (
    <section id="cardapio" className="section">
      <h2 className="text-2xl text-yellow-500 font-serif">Nossos serviços</h2>
      <p className="text-gray-300 mt-2">Tudo preparado para você aproveitar o melhor do botequim.</p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        {items.map(i=> (
          <article key={i.title} className="bg-botecoCard p-4 rounded-lg hover:translate-y-[-6px] transition-transform">
            <div className="text-2xl mb-2">{i.icon}</div>
            <h3 className="font-semibold">{i.title}</h3>
            <p className="text-gray-300 mt-2">{i.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

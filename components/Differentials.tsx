export default function Differentials(){
  const items = [
    {icon:'🎵',title:'Música ao Vivo',desc:'Programação especial.'},
    {icon:'🏠',title:'Ambiente Acolhedor',desc:'Mesas de madeira e iluminação quente.'},
    {icon:'🍺',title:'Chope Sempre Gelado',desc:'Temperatura ideal.'},
    {icon:'🥃',title:'Cachaças Artesanais',desc:'Seleção premium.'},
    {icon:'👨‍🍳',title:'Atendimento Familiar',desc:'Atendimento rápido e simpático.'}
  ]
  return (
    <section id="bebidas" className="section">
      <h2 className="text-2xl text-yellow-500 font-serif">Diferenciais</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {items.map(x=> (
          <div key={x.title} className="bg-botecoCard p-4 rounded-lg">
            <div className="text-2xl">{x.icon}</div>
            <h4 className="font-semibold mt-2">{x.title}</h4>
            <p className="text-gray-300 mt-1">{x.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'

const slides = [
  {text:'Ambiente perfeito para encontrar os amigos.',author:'Mariana'},
  {text:'O melhor chope da Efapi.',author:'Rogério'},
  {text:'Excelente atendimento e ótimas cachaças.',author:'Ana Paula'}
]

export default function Testimonials(){
  const [i,setI] = useState(0)
  useEffect(()=>{
    const t = setInterval(()=>setI(v=> (v+1) % slides.length),6000)
    return ()=>clearInterval(t)
  },[])
  return (
    <section id="depoimentos" className="section">
      <h2 className="text-2xl text-yellow-500 font-serif">Depoimentos</h2>
      <div className="mt-4 bg-botecoCard p-6 rounded">
        <blockquote className="text-gray-200 text-lg">"{slides[i].text}"</blockquote>
        <cite className="mt-3 block text-yellow-500">— {slides[i].author}</cite>
      </div>
    </section>
  )
}

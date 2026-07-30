import { useState } from 'react'

const photos = [
  {src:'/images/chope.jpg',alt:'Chope sendo servido'},
  {src:'/images/cervejas.jpg',alt:'Cervejas'},
  {src:'/images/drinks.jpg',alt:'Drinks'},
  {src:'/images/porcoes.jpg',alt:'Porções'},
  {src:'/images/ambiente.jpg',alt:'Ambiente'},
  {src:'/images/balcao.jpg',alt:'Balcão'}
]

export default function Gallery(){
  const [open,setOpen] = useState(false)
  const [current,setCurrent] = useState(0)
  return (
    <section id="galeria" className="section">
      <h2 className="text-2xl text-yellow-500 font-serif">Galeria</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
        {photos.map((p,i)=> (
          <button key={i} onClick={()=>{setCurrent(i);setOpen(true)}} className="rounded overflow-hidden">
            <img src={p.src} alt={p.alt} className="w-full h-40 object-cover" />
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={()=>setOpen(false)}>
          <div className="max-w-4xl mx-auto">
            <img src={photos[current].src} alt={photos[current].alt} className="w-full h-auto rounded"/>
          </div>
        </div>
      )}
    </section>
  )
}

import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section id="home" className="min-h-[60vh] flex items-center" style={{backgroundImage: "url('/images/hero.jpg')", backgroundSize:'cover', backgroundPosition:'center'}}>
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
          <p className="text-yellow-500 font-semibold">Botequim em Chapecó</p>
          <h1 className="text-4xl md:text-5xl font-serif text-white mt-2">Titete_Bonbagay</h1>
          <p className="mt-4 text-gray-300 max-w-2xl">Um botequim que respira tradição. Bebidas, cachaças, cervejas geladas, porções generosas, chope artesanal e uma carta de cachaças que honra o verdadeiro paladar sulista.</p>
          <div className="mt-6 flex gap-3">
            <a href="#reserva" className="bg-green-700 text-white px-5 py-3 rounded-full">🍺 Reservar Mesa</a>
            <a href="https://wa.me/5549989061106" target="_blank" rel="noreferrer" className="bg-transparent border border-white/10 px-5 py-3 rounded-full">📲 Pedir pelo WhatsApp</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

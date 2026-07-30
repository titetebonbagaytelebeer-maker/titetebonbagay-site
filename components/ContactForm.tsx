import { useState } from 'react'

export default function ContactForm(){
  const [status,setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')
  async function handleSubmit(e:React.FormEvent){
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = new FormData(form)
    setStatus('sending')
    try{
      const res = await fetch('/api/contact',{
        method:'POST',body:JSON.stringify(Object.fromEntries(data as any)),headers:{'Content-Type':'application/json'}
      })
      if(res.ok) setStatus('sent')
      else setStatus('error')
    }catch(err){setStatus('error')}
  }
  return (
    <section id="contato" className="section">
      <h2 className="text-2xl text-yellow-500 font-serif">Contato</h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="bg-botecoCard p-6 rounded space-y-4">
          <label className="block">Nome<input name="name" required className="w-full mt-2 p-2 rounded bg-black/40"/></label>
          <label className="block">Telefone<input name="phone" required className="w-full mt-2 p-2 rounded bg-black/40"/></label>
          <label className="block">Mensagem<textarea name="message" rows={5} required className="w-full mt-2 p-2 rounded bg-black/40"/></label>
          <div className="flex gap-3">
            <button type="submit" className="bg-green-700 px-4 py-2 rounded text-white" disabled={status==='sending'}>{status==='sending' ? 'Enviando...' : 'Enviar'}</button>
            <button type="reset" className="px-4 py-2 border rounded">Limpar</button>
          </div>
          {status==='sent' && <p className="text-green-400">Mensagem enviada com sucesso!</p>}
          {status==='error' && <p className="text-red-400">Erro ao enviar. Tente novamente.</p>}
        </form>

        <aside className="bg-transparent p-4 text-gray-300">
          <h3 className="text-xl">Contato rápido</h3>
          <p className="mt-2">📞 <a href="tel:+5549989061106">(49) 98906-1106</a></p>
          <p>✉️ <a href="mailto:titetebonbagaytelebeer@gmail.com">titetebonbagaytelebeer@gmail.com</a></p>
          <p className="mt-2">📍 Rua Paulo Pasquali, 345 — Efapi — Chapecó - SC</p>
          <p className="mt-2">⏰ Terça a Domingo — 09:00 — 03:00</p>
          <div className="mt-4">
            <iframe src="https://www.google.com/maps?q=Rua+Paulo+Pasquali+345+Chapec%C3%B3+SC&output=embed" className="w-full h-40 rounded" />
          </div>
        </aside>
      </div>
    </section>
  )
}

import nodemailer from 'nodemailer'
import type { NextRequest } from 'next/server'

export async function POST(req: NextRequest){
  const body = await req.json().catch(()=>null)
  if(!body) return new Response(JSON.stringify({error:'invalid'}),{status:400})

  // Expect env vars: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const to = process.env.CONTACT_TO || process.env.SMTP_USER

  if(!host || !user || !pass) {
    // If no SMTP configured, just return 501 with instructions
    return new Response(JSON.stringify({error:'SMTP_NOT_CONFIGURED', message:'Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in environment variables to enable sending.'}),{status:501})
  }

  try{
    const transporter = nodemailer.createTransport({ host, port, auth:{user,pass} })
    await transporter.sendMail({
      from: `site@titetebonbagay <${user}>`,
      to: to,
      subject: `Contato do site: ${body.name || 'Contato'}`,
      text: `Nome: ${body.name}\nTelefone: ${body.phone}\nMensagem:\n${body.message}`
    })
    return new Response(JSON.stringify({ok:true}),{status:200})
  }catch(err:any){
    console.error('send error',err)
    return new Response(JSON.stringify({error:'SEND_ERROR', detail: String(err)}),{status:500})
  }
}

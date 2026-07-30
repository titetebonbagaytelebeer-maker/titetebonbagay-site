import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Titete_Bonbagay — Botequim em Chapecó',
  description: 'Titete_Bonbagay — chope, cachaças, porções e ambiente acolhedor em Chapecó - SC.'
}

export default function RootLayout({ children }: { children: ReactNode }){
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  )
}

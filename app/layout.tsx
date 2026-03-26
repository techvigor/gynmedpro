import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: {
    template: '%s | GynMed Pro',
    default: 'GynMed Pro — Gestão de Solicitações Cirúrgicas',
  },
  description:
    'Sistema de gerenciamento de solicitações de cirurgia da Gynmed. Acompanhe o fluxo completo, do orçamento à realização.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="font-body antialiased bg-surface min-h-screen">
        {children}
      </body>
    </html>
  )
}

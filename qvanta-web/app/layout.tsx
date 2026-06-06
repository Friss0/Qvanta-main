import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { AppProvider } from '@/context/AppContext'
import WhatsAppButton from '@/components/WhatsAppButton'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
})

export const metadata: Metadata = {
  title: 'Qvanta Studio — Diseño web que convierte',
  description: 'Tu negocio ya es bueno. Que se note en internet. Creamos webs, e-commerce y sistemas digitales a medida.',
  icons: { icon: '/iso_Q_linea.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={plusJakarta.variable}>
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
        <WhatsAppButton />
      </body>
    </html>
  )
}

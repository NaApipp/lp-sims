import type { Metadata } from 'next'
import { inter, plusJakartaSans, jetBrainsMono } from '@/fonts'
import Header from '@/components/layout/Header'
import '@/app/globals.css'

export const metadata: Metadata = {
  title: 'SIMS — Sistem Informasi Manajemen Sekolah Modern',
  description: 'Platform manajemen sekolah terpadu dengan kejelasan antarmuka desktop kelas premium.',
  icons: {
    icon: '/images/sims-app-icon.png',
    apple: '/images/sims-app-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} bg-background text-text-primary font-body antialiased selection:bg-primary-soft selection:text-on-primary-soft`}
      >
        <Header />
        {children}
      </body>
    </html>
  )
}
import type { Metadata } from 'next'
import { inter, plusJakartaSans, jetBrainsMono } from '@/fonts'
import '@/app/globals.css'

export const metadata: Metadata = {
  title: 'SIMS — Sistem Informasi Manajemen Sekolah Modern',
  description: 'Platform manajemen sekolah terpadu dengan kejelasan antarmuka desktop kelas premium.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} bg-background text-text-primary font-body antialiased selection:bg-primary-soft selection:text-on-primary-soft`}
      >
        {children}
      </body>
    </html>
  )
}
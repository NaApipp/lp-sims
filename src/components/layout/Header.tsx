'use client'

import { useState } from 'react'
import { Layers, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Visi & Misi', href: '#visi-misi' },
  { label: 'Fitur Utama', href: '#fitur' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'FAQ', href: '#faq' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto h-16 px-gutter-md md:px-page-margin flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </span>
          <span className="font-headline text-title-md font-bold text-text-primary">
            SIMS
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-md text-text-secondary hover:text-text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#kontak"
            className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md font-medium hover:opacity-95 transition"
          >
            Jadwalkan Demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Buka menu navigasi"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md border border-border text-text-primary"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-surface px-gutter-md py-4 flex flex-col gap-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-label text-label-md text-text-secondary hover:text-text-primary py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#kontak"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md font-medium hover:opacity-95 transition"
          >
            Jadwalkan Demo
          </a>
        </div>
      )}
    </header>
  )
}
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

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
      <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 shrink-0">
          <Image
            src="/images/sims-app-icon.png"
            alt="Logo SIMS"
            width={40}
            height={40}
            priority
            className="w-10 h-10 rounded-xl object-contain shrink-0"
          />
          <span className="font-display text-xl font-bold tracking-tight text-text-primary">
            SIMS
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#kontak"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:opacity-95 transition"
          >
            Jadwalkan Demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Buka menu navigasi"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-border text-text-primary"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-surface px-4 sm:px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-text-secondary hover:text-text-primary py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#kontak"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:opacity-95 transition"
          >
            Jadwalkan Demo
          </a>
        </div>
      )}
    </header>
  )
}
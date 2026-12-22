'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function Header() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons()
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
        >
          <span className="w-8 h-8 rounded-md bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <i data-lucide="layers" className="w-4 h-4" aria-hidden="true"></i>
          </span>
          <span className="font-headline text-title-lg text-text-primary tracking-tight">
            SIMS
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-xl">
          <Link
            href="#dashboard-preview"
            className="font-label text-label-md text-text-secondary hover:text-text-primary transition-colors duration-state-change"
          >
            Dashboard
          </Link>
          <Link
            href="#fitur"
            className="font-label text-label-md text-text-secondary hover:text-text-primary transition-colors duration-state-change"
          >
            Fitur Utama
          </Link>
          <Link
            href="#keunggulan"
            className="font-label text-label-md text-text-secondary hover:text-text-primary transition-colors duration-state-change"
          >
            Keunggulan
          </Link>
          <Link
            href="#testimoni"
            className="font-label text-label-md text-text-secondary hover:text-text-primary transition-colors duration-state-change"
          >
            Sekolah Mitra
          </Link>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            href="/login"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-surface text-text-primary border border-border hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-md">Masuk</span>
          </Link>

          <Link
            href="#kontak"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-primary text-on-primary shadow-sm hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors transition-transform duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-md">Jadwalkan Demo</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
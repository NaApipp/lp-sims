'use client'

import { useEffect } from 'react'
import { siteConfig } from '@/config/site'

export default function SchoolsBar() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons()
    }
  }, [])

  return (
    <section id="testimoni" className="border-y border-border bg-surface py-gutter-xl px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-gutter-md text-center">
        <p className="font-label text-label-sm text-text-secondary uppercase tracking-wider">
          Dipercaya oleh {siteConfig.claim}
        </p>
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-lg items-center justify-items-center pt-gutter-xs">
          {siteConfig.sekolahMitra.map((sekolah, i) => (
            <span
              key={sekolah}
              className={`font-headline text-title-md text-text-secondary ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              {sekolah}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
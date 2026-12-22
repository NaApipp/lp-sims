'use client'

import { useEffect } from 'react'

export default function Hero() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons()
    }
  }, [])

  return (
    <section className="pt-section-sm md:pt-section-lg pb-section-sm md:pb-section-lg px-gutter-md md:px-page-margin">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-lg items-center">
        <div className="lg:col-span-5 flex flex-col items-start text-left gap-gutter-md animate-enter">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1 rounded-full bg-primary-soft text-on-primary-soft border border-border">
            <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
            <span className="font-label text-label-sm">SIMS Desktop Experience 4.2</span>
          </span>

          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg xl:text-display-lg text-text-primary text-balance">
            Kelola seluruh operasional sekolah dalam satu ruang kerja modern.
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-text-secondary text-pretty">
            Platform manajemen sekolah terpadu dengan kejelasan antarmuka desktop kelas premium. Pantau data siswa, kinerja guru, presensi harian, hingga laporan akademik secara real-time.
          </p>

          <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md animate-enter-delay-1">
            <a
              href="#kontak"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-primary text-on-primary shadow-sm hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors transition-transform duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">Konsultasikan Kebutuhan Sekolah</span>
            </a>
            <a
              href="#fitur"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-surface text-text-primary border border-border hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">Pelajari Layanan Kami</span>
            </a>
          </div>

          <div className="pt-gutter-xs flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-xs text-text-secondary">
            <span className="inline-flex items-center gap-1.5 font-body text-body-sm">
              <i data-lucide="check" className="w-4 h-4 text-primary shrink-0" aria-hidden="true"></i>
              Uji coba penuh 14 hari
            </span>
            <span className="inline-flex items-center gap-1.5 font-body text-body-sm">
              <i data-lucide="check" className="w-4 h-4 text-primary shrink-0" aria-hidden="true"></i>
              Pendampingan migrasi Dapodik
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
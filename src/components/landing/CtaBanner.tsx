'use client'

export default function CtaBanner() {
  return (
    <section id="kontak" className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin">
      <div className="max-w-4xl mx-auto bg-primary rounded-2xl p-gutter-lg md:p-gutter-xl text-on-primary">
        <div className="text-center">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-balance mb-gutter-md">
            Siap mengelola sekolah Anda dengan SIMS?
          </h2>
          <p className="text-primary-soft text-body-md mb-gutter-lg">
            Konsultasikan kebutuhan institusi Anda dengan tim kami dan dapatkan demo gratis 14 hari.
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-surface text-primary shadow-sm hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 transition-colors transition-transform duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">Konsultasikan Kebutuhan Sekolah</span>
          </a>
        </div>
      </div>
    </section>
  )
}
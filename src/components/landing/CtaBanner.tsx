export default function CtaBanner() {
  return (
    <section className="py-section-sm px-gutter-md md:px-page-margin bg-background">
      <div className="max-w-6xl mx-auto rounded-2xl bg-[#071324] text-white px-7 py-9 md:px-11 md:py-11 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2.5 max-w-xl">
          <h2 className="font-headline text-headline-sm md:text-headline-md font-bold leading-snug">
            Siap membawa standar manajemen baru ke sekolah Anda?
          </h2>
          <p className="font-body text-body-sm text-slate-300 leading-relaxed">
            Mulai uji coba penuh selama 14 hari dengan pendampingan migrasi data siswa dan guru tanpa biaya tambahan.
          </p>
        </div>

        <a
          href="#kontak"
          className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-primary text-on-primary font-label text-label-sm font-semibold shrink-0 hover:opacity-95 transition"
        >
          Jadwalkan Demo Sekarang
        </a>
      </div>
    </section>
  )
}
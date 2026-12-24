export default function CtaBanner() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#071324] text-white px-6 py-9 md:px-10 md:py-11 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-snug">
              Siap membawa standar manajemen baru ke sekolah Anda?
            </h2>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              Mulai uji coba penuh selama 14 hari dengan pendampingan migrasi data siswa dan guru tanpa biaya tambahan.
            </p>
          </div>

          <a
            href="#kontak"
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-primary text-on-primary text-sm font-semibold shrink-0 hover:opacity-95 transition"
          >
            Jadwalkan Demo Sekarang
          </a>
        </div>
      </div>
    </section>
  )
}
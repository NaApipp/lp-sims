import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      'Sejak menggunakan SIMS, rekap kehadiran dan progres nilai rapor 1.400 lebih siswa bisa saya pantau langsung dari satu layar. Rapat evaluasi kurikulum jauh lebih efektif karena datanya selalu mutakhir.',
    name: 'Drs. Hendra Wijaya, M.Pd.',
    role: 'Kepala Sekolah • SMA Negeri 1 Nusantara',
    initials: 'HW',
    badgeClass: 'bg-blue-50 text-blue-700',
  },
  {
    quote:
      'Migrasi data dari Dapodik berjalan sangat mulus berkat pendampingan tim SIMS. Penyusunan jadwal pelajaran anti-bentrok yang dulu memakan waktu seminggu penuh kini selesai dalam hitungan jam.',
    name: 'Siti Rahmawati, S.Kom.',
    role: 'Admin Sekolah / TU • SMK Telkom Harapan',
    initials: 'SR',
    badgeClass: 'bg-sky-50 text-sky-700',
  },
  {
    quote:
      'Guru dan wali kelas sangat terbantu dengan absensi per jam pelajaran serta input nilai dari HP. Informasi pengumuman sekolah juga tersampaikan rapi ke seluruh siswa tanpa tertinggal.',
    name: 'Ahmad Fauzan, S.Pd.',
    role: 'Waka Kurikulum • SMP IT Al-Falah',
    initials: 'AF',
    badgeClass: 'bg-emerald-50 text-emerald-700',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimoni" className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="inline-block rounded-full bg-primary-soft px-3 py-1 font-label text-label-xs font-semibold text-primary">
            Testimoni Sekolah Mitra
          </span>
          <h2 className="font-headline text-display-sm md:text-headline-lg font-bold text-text-primary leading-tight">
            Cerita nyata dari sekolah yang telah beralih ke SIMS.
          </h2>
          <p className="font-body text-body-md text-text-secondary">
            Dengarkan langsung pengalaman Kepala Sekolah, Operator TU, dan tim akademik setelah menerapkan SIMS dalam operasional harian.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-600" aria-label="Rating 5 dari 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-blue-200" />
                </div>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <span className={`w-10 h-10 rounded-full font-label text-label-sm font-bold flex items-center justify-center shrink-0 ${item.badgeClass}`}>
                  {item.initials}
                </span>
                <div>
                  <p className="font-headline text-label-md font-bold text-text-primary">
                    {item.name}
                  </p>
                  <p className="font-body text-body-xs text-text-secondary">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
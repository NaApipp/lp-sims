import { Users, CalendarCheck, BarChart3 } from 'lucide-react'

const FEATURES = [
  {
    icon: Users,
    title: 'Data Induk Siswa Terpusat',
    desc: 'Riwayat akademik, mutasi kelas, prestasi, dan kontak wali murid tersimpan rapi dalam satu profil terintegrasi.',
  },
  {
    icon: CalendarCheck,
    title: 'Presensi & Notifikasi Instan',
    desc: 'Catat kehadiran per jam pelajaran dengan laporan harian otomatis untuk wali kelas dan orang tua siswa.',
  },
  {
    icon: BarChart3,
    title: 'Analitik & Rapor Digital',
    desc: 'Visualisasi capaian nilai, rekap beban ajar guru, dan ekspor laporan siap cetak sesuai standar kurikulum nasional.',
  },
]

export default function Features() {
  return (
    <section id="fitur" className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="font-headline text-display-sm md:text-headline-lg font-bold text-text-primary leading-tight">
            Dirancang untuk kecepatan kerja tim akademik.
          </h2>
          <p className="font-body text-body-md text-text-secondary leading-relaxed">
            Setiap modul SIMS mengeliminasi pekerjaan administratif berulang sehingga kepala sekolah dan guru dapat berfokus pada kualitas pembelajaran.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-border bg-surface p-6 space-y-3.5"
              >
                <span className="w-10 h-10 rounded-lg bg-primary-soft text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-headline text-title-md font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
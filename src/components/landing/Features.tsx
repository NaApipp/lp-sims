import {
  Users,
  CalendarCheck,
  BookOpenCheck,
  BarChart3,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Users,
    title: 'Manajemen Data Guru & Siswa',
    description:
      'Pusat data terpadu untuk profil siswa, tenaga pendidik, rombongan belajar, hingga mutasi yang tersinkronisasi dengan Dapodik.',
  },
  {
    icon: CalendarCheck,
    title: 'Presensi Harian Real-Time',
    description:
      'Pencatatan kehadiran siswa dan guru secara cepat dengan rekap otomatis serta notifikasi langsung ke wali murid.',
  },
  {
    icon: BookOpenCheck,
    title: 'Penilaian & Rapor Akademik',
    description:
      'Input nilai formatif, sumatif, hingga pencetakan rapor Kurikulum Merdeka dan K-13 dalam satu alur kerja yang rapi.',
  },
  {
    icon: BarChart3,
    title: 'Analitik & Laporan Kepala Sekolah',
    description:
      'Pantau performa akademik, tingkat kehadiran, dan progres input nilai seluruh kelas melalui dasbor eksekutif.',
  },
  {
    icon: Smartphone,
    title: 'Portal Orang Tua & Siswa',
    description:
      'Akses jadwal pelajaran, pengumuman sekolah, tagihan administrasi, dan perkembangan belajar kapan saja.',
  },
  {
    icon: ShieldCheck,
    title: 'Keamanan & Hak Akses Berjenjang',
    description:
      'Kontrol penuh atas peran admin, kurikulum, wali kelas, guru mata pelajaran, hingga staf tata usaha.',
  },
]

export default function Features() {
  return (
    <section
      id="fitur"
      className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="inline-block font-label text-label-md text-primary font-semibold uppercase tracking-wider mb-2">
            Fitur Utama
          </span>
          <h2 className="font-headline text-headline-md md:text-headline-lg font-bold text-text-primary">
            Semua Kebutuhan Operasional Sekolah dalam Satu Platform
          </h2>
          <p className="mt-3 font-body text-body-md text-text-secondary">
            Dirancang khusus untuk menyederhanakan administrasi harian tanpa membebani guru dan staf sekolah.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="p-6 rounded-xl bg-surface border border-border hover:border-primary/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-soft text-primary flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-headline text-title-md font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
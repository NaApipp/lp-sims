import { Building2, Users, Activity, Clock, Layers, ShieldCheck, Headphones } from 'lucide-react'

const STATS = [
  {
    icon: Building2,
    iconBg: 'bg-blue-50 text-blue-600',
    value: '320+',
    label: 'Sekolah & Yayasan Mitra',
    desc: 'Tersebar di berbagai provinsi untuk jenjang SD, SMP, SMA, dan SMK.',
  },
  {
    icon: Users,
    iconBg: 'bg-sky-50 text-sky-600',
    value: '180rb+',
    label: 'Pengguna Aktif Harian',
    desc: 'Meliputi Admin TU, Kepala Sekolah, Guru, Wali Kelas, dan Siswa.',
  },
  {
    icon: Activity,
    iconBg: 'bg-emerald-50 text-emerald-600',
    value: '99,9%',
    label: 'Ketersediaan Sistem',
    desc: 'Infrastruktur cloud andal dengan pencadangan data otomatis harian.',
  },
  {
    icon: Clock,
    iconBg: 'bg-slate-100 text-slate-700',
    value: '70%',
    label: 'Efisiensi Administrasi',
    desc: 'Memangkas waktu rekap absensi, penjadwalan, dan cetak rapor.',
  },
]

const PILLARS = [
  { icon: Layers, title: 'Satu Platform', desc: 'Semua data akademik & operasional terpusat.' },
  { icon: ShieldCheck, title: 'Data Terjaga', desc: 'Hak akses terpisah sesuai peran pengguna.' },
  { icon: Headphones, title: 'Didampingi', desc: 'Pelatihan & migrasi data bersama tim ahli.' },
]

export default function AboutSection() {
  return (
    <section id="tentang" className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block rounded-full bg-primary-soft px-3 py-1 font-label text-label-xs font-semibold text-primary">
            Tentang Kami
          </span>
          <h2 className="font-headline text-display-sm md:text-headline-lg font-bold text-text-primary leading-tight">
            Membangun ekosistem digital pendidikan yang rapi, terpadu, dan terpercaya.
          </h2>
          <p className="font-body text-body-md text-text-secondary leading-relaxed">
            SIMS (Sistem Informasi Manajemen Sekolah) dikembangkan oleh tim praktisi teknologi pendidikan Indonesia untuk menjawab tantangan administrasi sekolah yang masih tersebar di berbagai berkas terpisah.
          </p>
          <p className="font-body text-body-md text-text-secondary leading-relaxed">
            Kami percaya setiap sekolah—mulai dari jenjang SD, SMP, SMA, hingga SMK—berhak memiliki sistem kerja modern yang memudahkan tugas Tata Usaha, membantu Kepala Sekolah mengambil keputusan berbasis data, serta memberi pengalaman belajar yang transparan bagi guru dan siswa.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
            {PILLARS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-label text-label-sm font-bold text-text-primary">
                      {item.title}
                    </p>
                    <p className="font-body text-body-xs text-text-secondary leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-surface p-6 space-y-3"
              >
                <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-headline text-headline-md font-bold text-text-primary">
                    {stat.value}
                  </p>
                  <p className="font-label text-label-sm font-semibold text-text-primary mt-1">
                    {stat.label}
                  </p>
                  <p className="font-body text-body-xs text-text-secondary mt-1.5 leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
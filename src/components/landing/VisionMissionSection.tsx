import { Compass, Crosshair } from 'lucide-react'

const MISSIONS = [
  {
    number: '01',
    title: 'Integrasi Administrasi',
    desc: 'Menyatukan pengelolaan data siswa, guru, kelas, jadwal, absensi, hingga rapor dalam satu sistem yang saling terhubung.',
  },
  {
    number: '02',
    title: 'Keputusan Berbasis Data',
    desc: 'Menyajikan laporan akademik dan indikator kehadiran secara real-time agar pimpinan sekolah dapat bertindak cepat dan tepat.',
  },
  {
    number: '03',
    title: 'Kemudahan Penggunaan',
    desc: 'Merancang antarmuka yang bersih dan ramah pengguna di perangkat desktop maupun ponsel tanpa kurva belajar yang rumit.',
  },
  {
    number: '04',
    title: 'Pendampingan Berkelanjutan',
    desc: 'Menyediakan bantuan migrasi data Dapodik, pelatihan operator sekolah, serta dukungan teknis responsif di setiap tahun ajaran.',
  },
]

export default function VisionMissionSection() {
  return (
    <section id="visi-misi" className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin bg-surface-subtle/50 border-y border-border scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="inline-block rounded-full bg-primary-soft px-3 py-1 font-label text-label-xs font-semibold text-primary">
            Visi & Misi
          </span>
          <h2 className="font-headline text-display-sm md:text-headline-lg font-bold text-text-primary leading-tight">
            Komitmen kami untuk memajukan tata kelola sekolah Indonesia.
          </h2>
          <p className="font-body text-body-md text-text-secondary">
            Setiap fitur yang kami bangun berlandaskan arah pengembangan yang jelas demi mendukung kualitas pendidikan nasional.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-2xl bg-[#071324] text-white p-8 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <span className="w-11 h-11 rounded-xl bg-sky-500 text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </span>
              <div className="space-y-3">
                <p className="font-label text-label-xs uppercase tracking-widest text-sky-400 font-semibold">
                  Visi Kami
                </p>
                <h3 className="font-headline text-headline-sm md:text-headline-md font-bold leading-snug">
                  Menjadi platform manajemen sekolah terdepan di Indonesia yang mendorong transformasi digital pendidikan secara menyeluruh, transparan, dan berkelanjutan.
                </h3>
              </div>
            </div>
            <p className="font-body text-body-xs text-slate-300 border-t border-white/15 pt-4 leading-relaxed">
              Menghadirkan standar operasional sekolah modern yang dapat diakses dengan mudah oleh institusi pendidikan di seluruh daerah.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <Crosshair className="w-4 h-4" />
                <span className="font-label text-label-xs uppercase tracking-wider font-semibold">
                  Misi Kami
                </span>
              </div>
              <h3 className="font-headline text-title-lg font-bold text-text-primary">
                Empat Pilar Langkah Nyata
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MISSIONS.map((item) => (
                <div
                  key={item.number}
                  className="rounded-xl border border-border bg-background p-5 space-y-2"
                >
                  <span className="inline-block rounded bg-primary-soft px-2 py-0.5 font-mono text-label-xs font-semibold text-primary">
                    {item.number}
                  </span>
                  <h4 className="font-headline text-title-sm font-bold text-text-primary">
                    {item.title}
                  </h4>
                  <p className="font-body text-body-xs text-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import { useEffect } from 'react'

const features = [
  {
    title: 'Manajemen Data Siswa',
    description: 'Kelola NIS/NISN, kelas, dan data wali murid dengan fitur impor CSV dan pencarian cepat.',
  },
  {
    title: 'Manajemen Guru & Kelas',
    description: 'Data guru dengan NIP, mata pelajaran, beban ajar, dan wali kelas untuk setiap rombel.',
  },
  {
    title: 'Presensi Digital',
    description: 'Input absensi per kelas dan jam pelajaran (hadir/izin/sakit/alpa) dengan rekap real-time.',
  },
  {
    title: 'Nilai & Rapor Akademik',
    description: 'Input nilai UH, UTS, UAS, dan generate rapor per siswa secara otomatis.',
  },
  {
    title: 'Laporan Siap Cetak',
    description: 'Rekap kehadiran dan nilai dengan ekspor CSV serta tampilan siap dicetak.',
  },
  {
    title: 'Pengaturan Sekolah',
    description: 'Kelola profil sekolah, tahun ajaran, dan manajemen pengguna dengan role-based access.',
  },
]

export default function Features() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons()
    }
  }, [])

  return (
    <section id="fitur" className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-text-primary text-balance">
            Dirancang untuk kecepatan kerja tim akademik.
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-text-secondary text-pretty">
            Setiap modul SIMS mengeliminasi pekerjaan administratif berulang sehingga kepala sekolah dan guru dapat berfokus pada kualitas pembelajaran.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-surface border border-border rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"
            >
              <h3 className="font-headline text-title-md text-text-primary">{feature.title}</h3>
              <p className="font-body text-body-md text-text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
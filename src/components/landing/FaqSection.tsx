'use client'

import { useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'

const FAQS = [
  {
    q: 'Apa itu SIMS dan siapa saja yang menggunakannya?',
    a: 'SIMS adalah platform manajemen sekolah untuk kepala sekolah, tata usaha, guru, wali kelas, dan yayasan.',
  },
  {
    q: 'Modul apa saja yang tersedia di SIMS?',
    a: 'Mencakup pendataan siswa & guru, jadwal, presensi harian, penilaian, rapor digital, serta laporan eksekutif.',
  },
  {
    q: 'Apakah data Dapodik yang sudah ada bisa diintegrasikan?',
    a: 'Ya, tim implementasi mendampingi proses migrasi dan sinkronisasi data agar tidak ada input ganda.',
  },
  {
    q: 'Apakah akses pengguna bisa dibatasi per peran?',
    a: 'Tersedia kontrol hak akses berbasis peran (admin, kepala sekolah, kurikulum, wali kelas, dan guru mapel).',
  },
  {
    q: 'Bagaimana cara mulai menggunakan SIMS di sekolah kami?',
    a: 'Jadwalkan sesi konsultasi singkat, ikuti uji coba 14 hari, lalu lakukan pendampingan migrasi data.',
  },
]

export default function FaqSection() {
  const [query, setQuery] = useState('')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return FAQS
    return FAQS.filter((item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q))
  }, [query])

  return (
    <section id="faq" className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin bg-surface-subtle/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-headline text-headline-lg text-text-primary">Punya Pertanyaan Seputar SIMS?</h2>
          <p className="mt-2 font-body text-body-md text-text-secondary">
            Temukan jawaban atas pertanyaan yang sering diajukan tentang sistem manajemen sekolah SIMS.
          </p>
        </div>

        <label className="relative block mb-4">
          <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pertanyaan atau topik..."
            className="w-full rounded-lg border border-border bg-surface pl-10 pr-4 py-2.5 text-body-sm text-text-primary outline-none focus:border-primary"
          />
        </label>

        <div className="space-y-2.5">
          {filtered.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q} className="rounded-xl border border-border bg-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-label text-label-lg text-text-primary cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && <div className="px-5 pb-4 text-body-sm text-text-secondary">{item.a}</div>}
              </div>
            )
          })}
        </div>

        <div className="mt-6 rounded-xl border border-border bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-headline text-title-md text-text-primary">Masih Punya Pertanyaan?</h3>
            <p className="text-body-sm text-text-secondary">
              Konsultasikan SIMS dan kebutuhan informasi awal mengenai alur kerja atau pengadaan sekolah Anda.
            </p>
          </div>
          <a href="#kontak" className="shrink-0 rounded-md bg-primary px-4 py-2.5 font-label text-label-lg text-on-primary">
            Hubungi Tim Kami
          </a>
        </div>
      </div>
    </section>
  )
}
'use client'

import { useMemo, useState } from 'react'
import { Search, Plus, Minus } from 'lucide-react'

type Category = 'Semua' | 'Umum' | 'Fitur & Data' | 'Uji Coba & Demo'

const FAQ_ITEMS: Array<{
  q: string
  a: string
  category: Exclude<Category, 'Semua'>
}> = [
  {
    category: 'Umum',
    q: 'Apa itu SIMS dan siapa saja yang menggunakannya?',
    a: 'SIMS adalah Sistem Informasi Manajemen Sekolah berbasis web yang digunakan oleh Kepala Sekolah, Tata Usaha/Operator, Guru, Wali Kelas, Siswa, serta Yayasan untuk mengelola operasional harian.',
  },
  {
    category: 'Fitur & Data',
    q: 'Modul apa saja yang tersedia di SIMS?',
    a: 'Mencakup data induk siswa & guru, presensi harian/per jam pelajaran, jadwal anti-bentrok, penilaian & rapor digital, pengumuman sekolah, serta analitik laporan eksekutif.',
  },
  {
    category: 'Fitur & Data',
    q: 'Apakah data Dapodik yang sudah ada bisa dipindahkan?',
    a: 'Ya. Tim implementasi membantu proses pemetaan dan migrasi data awal dari format spreadsheet/Dapodik sehingga sekolah tidak perlu input ulang dari nol.',
  },
  {
    category: 'Uji Coba & Demo',
    q: 'Apakah tersedia uji coba gratis dan demo sistem?',
    a: 'Tersedia uji coba penuh selama 14 hari beserta sesi demo terpandu bersama tim kami untuk menyesuaikan alur kerja sekolah Anda.',
  },
  {
    category: 'Uji Coba & Demo',
    q: 'Bagaimana cara mulai menggunakan SIMS di sekolah kami?',
    a: 'Klik tombol Jadwalkan Demo atau isi Formulir Permintaan Konsultasi di bagian bawah; tim kami akan menyiapkan ruang demo dan rencana migrasi.',
  },
]

const CATEGORIES: Category[] = ['Semua', 'Umum', 'Fitur & Data', 'Uji Coba & Demo']

export default function FaqSection() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('Semua')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FAQ_ITEMS.filter((item) => {
      const matchCat = category === 'Semua' || item.category === category
      const matchQuery = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [query, category])

  return (
    <section id="faq" className="py-16 md:py-20 bg-surface-subtle/40 border-y border-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2.5">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
              Punya Pertanyaan Seputar SIMS?
            </h2>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              Temukan jawaban atas pertanyaan yang sering diajukan tentang sistem informasi manajemen sekolah SIMS.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari pertanyaan seputar SIMS..."
                className="w-full rounded-lg border border-border bg-surface pl-10 pr-4 py-2.5 text-sm text-text-primary"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                    category === cat
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.q} className="rounded-xl border border-border bg-surface overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-base font-semibold text-text-primary"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-primary shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-text-secondary shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 border-t border-border/60 text-sm text-text-secondary leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-text-primary">
                Masih Punya Pertanyaan?
              </h3>
              <p className="text-sm text-text-secondary">
                Hubungi tim SIMS dan dapatkan informasi lebih lanjut mengenai solusi digital untuk pengelolaan sekolah Anda.
              </p>
            </div>
            <a
              href="#kontak"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary text-on-primary text-xs font-semibold shrink-0 hover:opacity-95 transition"
            >
              Hubungi Tim Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
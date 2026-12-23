'use client'

import { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  School,
  CalendarCheck,
  BookOpen,
  BarChart3,
  Settings,
  ShieldCheck,
  ChevronsUpDown,
} from 'lucide-react'

type NavKey = 'dashboard' | 'siswa' | 'guru' | 'kelas' | 'absensi' | 'akademik' | 'laporan' | 'pengaturan'

const NAV_ITEMS: { key: NavKey; label: string; count?: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', count: '1.428', icon: LayoutDashboard },
  { key: 'siswa', label: 'Siswa', count: '1.428', icon: Users },
  { key: 'guru', label: 'Guru', count: '94', icon: GraduationCap },
  { key: 'kelas', label: 'Kelas', count: '42', icon: School },
  { key: 'absensi', label: 'Absensi', icon: CalendarCheck },
  { key: 'akademik', label: 'Akademik', icon: BookOpen },
  { key: 'laporan', label: 'Laporan', icon: BarChart3 },
  { key: 'pengaturan', label: 'Pengaturan', icon: Settings },
]

const TITLE_MAP: Record<NavKey, string> = {
  dashboard: 'Ringkasan Operasional Sekolah',
  siswa: 'Direktori & Data Induk Siswa',
  guru: 'Manajemen Guru & Beban Ajar',
  kelas: 'Daftar Rombongan Belajar',
  absensi: 'Statistik Kehadiran Harian',
  akademik: 'Kurikulum & Penilaian Akademik',
  laporan: 'Pusat Laporan & Ekspor Data',
  pengaturan: 'Pengaturan Sistem Sekolah',
}

const KPI_MAP: Record<NavKey, { label: string; value: string; delta: string; color: string }[]> = {
  dashboard: [
    { label: 'Total Siswa', value: '1.428', delta: '+3,2%', color: 'text-success' },
    { label: 'Data Guru', value: '94', delta: '98% Aktif', color: 'text-primary' },
    { label: 'Jumlah Kelas', value: '42', delta: '3 Tingkat', color: 'text-text-secondary' },
    { label: 'Kehadiran', value: '96,8%', delta: '+1,4%', color: 'text-success' },
  ],
  siswa: [
    { label: 'Siswa Aktif', value: '1.428', delta: '+12 bulan ini', color: 'text-success' },
    { label: 'Rombel Terdaftar', value: '42', delta: '100% valid', color: 'text-primary' },
    { label: 'Beasiswa', value: '118', delta: '8,2%', color: 'text-text-secondary' },
    { label: 'Mutasi Masuk', value: '6', delta: 'TA 2026/2027', color: 'text-success' },
  ],
  guru: [
    { label: 'Total Guru', value: '94', delta: '98% Aktif', color: 'text-success' },
    { label: 'Wali Kelas', value: '42', delta: 'Lengkap', color: 'text-primary' },
    { label: 'Jurnal Mengajar', value: '94%', delta: 'Hari ini', color: 'text-success' },
    { label: 'Sertifikasi', value: '71', delta: '75,5%', color: 'text-text-secondary' },
  ],
  kelas: [
    { label: 'Kelas X', value: '14', delta: '482 siswa', color: 'text-text-secondary' },
    { label: 'Kelas XI', value: '14', delta: '476 siswa', color: 'text-text-secondary' },
    { label: 'Kelas XII', value: '14', delta: '470 siswa', color: 'text-text-secondary' },
    { label: 'Rata-rata Rombel', value: '34', delta: 'Ideal', color: 'text-success' },
  ],
  absensi: [
    { label: 'Hadir Hari Ini', value: '96,8%', delta: '1.382 siswa', color: 'text-success' },
    { label: 'Izin / Sakit', value: '38', delta: '2,6%', color: 'text-warning' },
    { label: 'Alpha', value: '8', delta: '0,6%', color: 'text-error' },
    { label: 'Notifikasi Ortu', value: '100%', delta: 'Terkirim', color: 'text-primary' },
  ],
  akademik: [
    { label: 'Nilai Rapor', value: '95%', delta: '40/42 kelas', color: 'text-success' },
    { label: 'Bank Soal', value: '1.240', delta: 'Terverifikasi', color: 'text-primary' },
    { label: 'Jadwal Aktif', value: 'Genap', delta: 'TA 2026/2027', color: 'text-text-secondary' },
    { label: 'Remedial', value: '3,1%', delta: 'Tercatat', color: 'text-warning' },
  ],
  laporan: [
    { label: 'Rapor Digital', value: '1.356', delta: 'Siap cetak', color: 'text-success' },
    { label: 'Rekap Absensi', value: 'Bulanan', delta: 'PDF & XLSX', color: 'text-primary' },
    { label: 'Audit Dapodik', value: '0 Error', delta: 'Tersinkron', color: 'text-success' },
    { label: 'Ekspor Terakhir', value: '08:00', delta: 'Otomatis', color: 'text-text-secondary' },
  ],
  pengaturan: [
    { label: 'Tahun Ajaran', value: '2026/2027', delta: 'Aktif', color: 'text-primary' },
    { label: 'Role Pengguna', value: '6 Level', delta: 'RBAC', color: 'text-text-secondary' },
    { label: 'Backup Harian', value: '02:00', delta: 'Terenkripsi', color: 'text-success' },
    { label: 'Webhook API', value: 'Online', delta: '99,98%', color: 'text-success' },
  ],
}

const CHART_SERIES = {
  mingguan: {
    labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    a: [88, 94, 91, 96, 87, 72],
    b: [76, 84, 89, 82, 79, 64],
    c: [68, 78, 85, 90, 82, 75],
  },
  bulanan: {
    labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    a: [82, 88, 92, 95, 93, 97],
    b: [74, 80, 86, 88, 90, 91],
    c: [70, 79, 84, 91, 88, 94],
  },
}

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<'mingguan' | 'bulanan'>('mingguan')
  const [activeNav, setActiveNav] = useState<NavKey>('dashboard')

  const currentSeries = CHART_SERIES[activeTab]

  return (
    <div id="dashboard-preview" className="lg:col-span-7 w-full animate-enter-delay-2">
      <div className="macos-float macos-window-shadow bg-surface rounded-2xl overflow-hidden border border-border">
        <div className="bg-surface-glass/90 backdrop-blur-md border-b border-border px-gutter-md py-2.5 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-1.5 shrink-0" aria-label="Kontrol jendela macOS">
            <span className="w-3 h-3 rounded-full bg-macos-close inline-block" />
            <span className="w-3 h-3 rounded-full bg-macos-minimize inline-block" />
            <span className="w-3 h-3 rounded-full bg-macos-maximize inline-block" />
          </div>
          <div className="flex items-center gap-gutter-xs min-w-0">
            <School className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-text-primary truncate">
              SIMS — SMA Negeri 1 Nusantara
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            TA 2026/2027
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 bg-background">
          <aside className="md:col-span-4 bg-surface border-b md:border-b-0 md:border-r border-border p-gutter-sm md:p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-sm">
              <div className="hidden md:flex items-center justify-between px-2 py-1.5 rounded-md bg-surface-subtle border border-border">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-sm bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <p className="font-label text-label-sm text-text-primary truncate">Portal Akademik</p>
                </div>
                <ChevronsUpDown className="w-3.5 h-3.5 text-on-surface-subtle shrink-0" aria-hidden="true" />
              </div>

              <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon
                  const isActive = activeNav === item.key
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveNav(item.key)}
                      className={`shrink-0 flex items-center justify-between gap-2 px-2 py-1.5 rounded-md transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-primary-soft text-on-primary-soft font-semibold'
                          : 'text-text-secondary hover:bg-surface-subtle hover:text-text-primary'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-label text-label-sm">{item.label}</span>
                      </span>
                      {item.count ? (
                        <span className="hidden md:inline-flex px-1.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm tabular-nums">
                          {item.count}
                        </span>
                      ) : null}
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className="hidden md:flex items-center gap-2 pt-gutter-sm border-t border-border">
              <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                DR
              </div>
              <div className="min-w-0">
                <p className="font-label text-label-sm text-text-primary truncate">Drs. Hendra Wijaya</p>
                <p className="font-body text-label-sm text-text-secondary truncate">Kepala Sekolah</p>
              </div>
            </div>
          </aside>

          <div className="md:col-span-8 p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
              <div>
                <h2 className="font-headline text-title-md text-text-primary">{TITLE_MAP[activeNav]}</h2>
                <p className="font-body text-label-sm text-text-secondary">Senin, 21 Des 2026 — 08:15 WIB</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
                Tersinkron
              </span>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {KPI_MAP[activeNav].map((stat) => (
                <article key={stat.label} className="bg-surface border border-border rounded-lg p-3 shadow-sm">
                  <span className="font-label text-label-sm text-text-secondary">{stat.label}</span>
                  <div className="flex items-baseline justify-between gap-1 mt-1">
                    <span className="font-headline text-title-lg text-text-primary tabular-nums">{stat.value}</span>
                    <span className={`font-label text-label-sm tabular-nums ${stat.color}`}>{stat.delta}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-title-md text-text-primary">Grafik Aktivitas Sekolah</h3>
                <div className="inline-flex items-center p-0.5 rounded-md bg-surface-subtle border border-border gap-0.5">
                  {(['mingguan', 'bulanan'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-2.5 py-1 rounded-sm font-label text-label-sm capitalize cursor-pointer ${
                        activeTab === tab
                          ? 'bg-surface text-text-primary shadow-sm'
                          : 'text-on-surface-subtle hover:text-text-primary'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-6 gap-2 items-end h-32 pt-2 border-b border-border pb-1">
                {currentSeries.labels.map((label, i) => (
                  <div key={label} className="flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-24">
                      <div className="w-2 rounded-t-sm bg-primary" style={{ height: `${currentSeries.a[i]}%` }} />
                      <div className="w-2 rounded-t-sm bg-secondary" style={{ height: `${currentSeries.b[i]}%` }} />
                      <div className="w-2 rounded-t-sm bg-accent" style={{ height: `${currentSeries.c[i]}%` }} />
                    </div>
                    <span className="font-mono text-mono-sm text-text-secondary">{label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md font-body text-label-sm text-text-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-primary inline-block" /> Presensi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-secondary inline-block" /> Guru
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-accent inline-block" /> Tugas
                </span>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-headline text-title-md text-text-primary">Informasi Akademik</h3>
                <BookOpen className="w-4 h-4 text-primary" aria-hidden="true" />
              </div>
              <div className="divide-y divide-border text-body-sm">
                <div className="py-2 flex items-center justify-between">
                  <span>Input Nilai Rapor Semester (40/42 kelas)</span>
                  <span className="font-mono text-mono-sm text-primary tabular-nums">95%</span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span>Rapat Evaluasi Kurikulum • Ruang Sidang</span>
                  <span className="font-mono text-mono-sm text-text-secondary tabular-nums">14:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
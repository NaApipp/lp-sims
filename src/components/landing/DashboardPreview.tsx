'use client'

import { useEffect, useState } from 'react'

export default function DashboardPreview() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons()
    }
  }, [])

  const [activeTab, setActiveTab] = useState<'mingguan' | 'bulanan'>('mingguan')
  const [activeNav, setActiveNav] = useState<string>('dashboard')

  const navItems = [
    { key: 'dashboard', label: 'Dashboard', count: '1.428', icon: 'layout-dashboard' },
    { key: 'siswa', label: 'Siswa', count: '1.428', icon: 'users' },
    { key: 'guru', label: 'Guru', count: '94', icon: 'graduation-cap' },
    { key: 'kelas', label: 'Kelas', count: '42', icon: 'school' },
    { key: 'absensi', label: 'Absensi', count: '', icon: 'calendar-check' },
    { key: 'akademik', label: 'Akademik', count: '', icon: 'book-open' },
    { key: 'laporan', label: 'Laporan', count: '', icon: 'chart-bar' },
    { key: 'pengaturan', label: 'Pengaturan', count: '', icon: 'settings' },
  ]

  const titleMap: Record<string, string> = {
    dashboard: 'Ringkasan Operasional Sekolah',
    siswa: 'Direktori & Data Induk Siswa',
    guru: 'Manajemen Guru & Beban Ajar',
    kelas: 'Daftar Rombongan Belajar',
    absensi: 'Statistik Kehadiran Harian',
    akademik: 'Kurikulum & Penilaian Akademik',
    laporan: 'Pusat Laporan & Ekspor Data',
    pengaturan: 'Pengaturan Sistem Sekolah',
  }

  const [sectionTitle, setSectionTitle] = useState(titleMap.dashboard)

  const handleNavClick = (key: string) => {
    setActiveNav(key)
    setSectionTitle(titleMap[key] || titleMap.dashboard)
  }

  return (
    <div id="dashboard-preview" className="lg:col-span-7 w-full animate-enter-delay-2">
      <div className="macos-float macos-window-shadow bg-surface rounded-2xl overflow-hidden border border-border">
        <div className="bg-surface-glass/90 backdrop-blur-md border-b border-border px-gutter-md py-2.5 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-1.5 shrink-0" aria-label="Kontrol jendela macOS">
            <span className="w-3 h-3 rounded-full bg-macos-close inline-block" title="Close"></span>
            <span className="w-3 h-3 rounded-full bg-macos-minimize inline-block" title="Minimize"></span>
            <span className="w-3 h-3 rounded-full bg-macos-maximize inline-block" title="Maximize"></span>
          </div>
          <div className="flex items-center gap-gutter-xs min-w-0">
            <i data-lucide="school" className="w-4 h-4 text-primary shrink-0" aria-hidden="true"></i>
            <span className="font-label text-label-sm text-text-primary truncate">
              SIMS — SMA Negeri 1 Nusantara
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-gutter-xs shrink-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-primary-soft text-on-primary-soft font-label text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
              TA 2026/2027
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 bg-background">
          <aside
            aria-label="Navigasi dashboard SIMS"
            className="md:col-span-4 bg-surface border-b md:border-b-0 md:border-r border-border p-gutter-sm md:p-gutter-md flex flex-col justify-between gap-gutter-sm"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="hidden md:flex items-center justify-between px-2 py-1.5 rounded-md bg-surface-subtle border border-border">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-sm bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                    <i data-lucide="shield-check" className="w-3.5 h-3.5" aria-hidden="true"></i>
                  </div>
                  <div className="min-w-0">
                    <p className="font-label text-label-sm text-text-primary truncate">Portal Akademik</p>
                  </div>
                </div>
                <i data-lucide="chevrons-up-down" className="w-3.5 h-3.5 text-on-surface-subtle shrink-0" aria-hidden="true"></i>
              </div>

              <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0" id="sims-sidebar-nav">
                {navItems.map((item) => {
                  const isActive = activeNav === item.key
                  return (
                    <button
                      key={item.key}
                      type="button"
                      data-nav-item={item.key}
                      onClick={() => handleNavClick(item.key)}
                      className={`sims-nav-btn shrink-0 flex items-center justify-between gap-2 px-2 py-1.5 rounded-md transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'bg-primary-soft text-on-primary-soft'
                          : 'text-text-secondary hover:bg-surface-subtle hover:text-text-primary'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded-sm flex items-center justify-center shadow-sm transition-colors duration-state-change ${
                            isActive
                              ? 'bg-surface text-primary'
                              : 'bg-surface-subtle text-on-surface-subtle'
                          }`}
                        >
                          <i data-lucide={item.icon} className="w-3.5 h-3.5" aria-hidden="true"></i>
                        </span>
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
                <p className="font-label text-label-sm text-text-primary truncate">
                  Drs. Hendra Wijaya
                </p>
                <p className="font-body text-label-sm text-text-secondary truncate">
                  Kepala Sekolah
                </p>
              </div>
            </div>
          </aside>

          <div className="md:col-span-8 p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
              <div>
                <h2 className="font-headline text-title-md text-text-primary" id="dashboard-section-title">
                  {sectionTitle}
                </h2>
                <p className="font-body text-label-sm text-text-secondary">
                  Senin, 21 Des 2026 — 08:15 WIB
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-success inline-block"></span>
                Tersinkron
              </span>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {[
                { label: 'Total Siswa', value: '1.428', delta: '+3,2%', deltaColor: 'text-success', icon: 'users' },
                { label: 'Data Guru', value: '94', delta: '98% Aktif', deltaColor: 'text-primary', icon: 'graduation-cap' },
                { label: 'Jumlah Kelas', value: '42', delta: '3 Tingkat', deltaColor: 'text-text-secondary', icon: 'school' },
                { label: 'Kehadiran', value: '96,8%', delta: '+1,4%', deltaColor: 'text-success', icon: 'calendar-check' },
              ].map((stat) => (
                <article
                  key={stat.label}
                  className="bg-surface border border-border rounded-lg p-3 shadow-sm flex flex-col gap-1"
                >
                  <header className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-text-secondary">{stat.label}</span>
                    <i data-lucide={stat.icon} className="w-4 h-4 text-primary shrink-0" aria-hidden="true"></i>
                  </header>
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="font-headline text-title-lg text-text-primary tabular-nums">{stat.value}</span>
                    <span className={`font-label text-label-sm tabular-nums ${stat.deltaColor}`}>{stat.delta}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-headline text-title-md text-text-primary">Grafik Aktivitas Sekolah</h3>
                </div>
                <div className="inline-flex items-center p-0.5 rounded-md bg-surface-subtle border border-border gap-0.5">
                  <button
                    role="tab"
                    aria-selected={activeTab === 'mingguan'}
                    aria-controls="panel-mingguan"
                    onClick={() => setActiveTab('mingguan')}
                    className={`px-2.5 py-1 rounded-sm transition-colors duration-state-change cursor-pointer ${
                      activeTab === 'mingguan'
                        ? 'bg-surface text-text-primary shadow-sm'
                        : 'text-on-surface-subtle hover:text-text-primary'
                    }`}
                  >
                    <span className="font-label text-label-sm">Mingguan</span>
                  </button>
                  <button
                    role="tab"
                    aria-selected={activeTab === 'bulanan'}
                    aria-controls="panel-bulanan"
                    onClick={() => setActiveTab('bulanan')}
                    className={`px-2.5 py-1 rounded-sm transition-colors duration-state-change cursor-pointer ${
                      activeTab === 'bulanan'
                        ? 'bg-surface text-text-primary shadow-sm'
                        : 'text-on-surface-subtle hover:text-text-primary'
                    }`}
                  >
                    <span className="font-label text-label-sm">Bulanan</span>
                  </button>
                </div>
              </div>

              <div role="tabpanel" id="panel-mingguan" aria-labelledby="tab-mingguan">
                <div className={`grid grid-cols-6 gap-2 items-end h-32 pt-2 border-b border-border pb-1 ${activeTab === 'mingguan' ? '' : 'hidden'}`}>
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day, i) => (
                    <div key={day} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div className="w-full flex items-end justify-center gap-1 h-24">
                        <div className="w-2 rounded-t-sm bg-primary chart-bar" style={{ height: [88, 94, 91, 96, 87, 72][i] + '%' }}></div>
                        <div className="w-2 rounded-t-sm bg-secondary chart-bar" style={{ height: [76, 84, 89, 82, 79, 64][i] + '%' }}></div>
                        <div className="w-2 rounded-t-sm bg-accent chart-bar" style={{ height: [68, 78, 85, 90, 82, 75][i] + '%' }}></div>
                      </div>
                      <span className="font-mono text-mono-sm text-text-secondary">{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div role="tabpanel" id="panel-bulanan" aria-labelledby="tab-bulanan" className="hidden">
                <div className="grid grid-cols-6 gap-2 items-end h-32 pt-2 border-b border-border pb-1">
                  {['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'].map((month, i) => (
                    <div key={month} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div className="w-full flex items-end justify-center gap-1 h-24">
                        <div className="w-2 rounded-t-sm bg-primary" style={{ height: [82, 88, 92, 95, 93, 97][i] + '%' }}></div>
                        <div className="w-2 rounded-t-sm bg-secondary" style={{ height: [74, 80, 86, 88, 90, 91][i] + '%' }}></div>
                        <div className="w-2 rounded-t-sm bg-accent" style={{ height: [70, 79, 84, 91, 88, 94][i] + '%' }}></div>
                      </div>
                      <span className="font-mono text-mono-sm text-text-secondary">{month}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-sm bg-primary inline-block"></span> Presensi
                </span>
                <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-sm bg-secondary inline-block"></span> Guru
                </span>
                <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-sm bg-accent inline-block"></span> Tugas
                </span>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-title-md text-text-primary">Informasi Akademik</h3>
                <i data-lucide="book-open" className="w-4 h-4 text-primary shrink-0" aria-hidden="true"></i>
              </div>
              <div className="divide-y divide-border">
                <div className="py-2 flex items-center justify-between gap-2">
                  <span className="font-body text-body-sm text-text-primary">Input Nilai Rapor Semester (40/42 kelas)</span>
                  <span className="font-mono text-mono-sm text-primary tabular-nums shrink-0">95%</span>
                </div>
                <div className="py-2 flex items-center justify-between gap-2">
                  <span className="font-body text-body-sm text-text-primary">Rapat Evaluasi Kurikulum • Ruang Sidang</span>
                  <span className="font-mono text-mono-sm text-text-secondary tabular-nums shrink-0">14:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

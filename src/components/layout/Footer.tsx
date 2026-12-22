'use client'

import { useEffect } from 'react'

export default function Footer() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons()
    }
    const el = document.getElementById('footer-year')
    if (el) el.textContent = String(new Date().getFullYear())
  }, [])

  return (
    <footer className="bg-secondary text-on-secondary pt-section-sm md:pt-section-lg pb-gutter-xl px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <a
              href="#"
              className="inline-flex items-center gap-gutter-sm self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
            >
              <span className="w-8 h-8 rounded-md bg-primary text-on-primary flex items-center justify-center">
                <i data-lucide="layers" className="w-4 h-4" aria-hidden="true"></i>
              </span>
              <span className="font-headline text-title-lg text-on-secondary tracking-tight">
                SIMS
              </span>
            </a>
            <p className="font-body text-body-sm text-border-strong max-w-sm text-pretty">
              Solusi teknologi digital untuk membantu institusi pendidikan mengelola administrasi dan operasional sekolah secara lebih efektif dan terintegrasi.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-md text-on-secondary">Navigasi</h3>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <a href="#" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#dashboard-preview" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Visi & Misi
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-md text-on-secondary">Layanan</h3>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <a href="#dashboard-preview" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Sistem Informasi Manajemen Sekolah
                </a>
              </li>
              <li>
                <a href="#fitur" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Manajemen Data Siswa
                </a>
              </li>
              <li>
                <a href="#fitur" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Presensi dan Kehadiran
                </a>
              </li>
              <li>
                <a href="#dashboard-preview" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Administrasi Akademik
                </a>
              </li>
              <li>
                <a href="#fitur" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
                  Laporan Sekolah
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-md text-on-secondary">Hubungi Kami</h3>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="flex items-start gap-gutter-sm font-body text-body-sm text-border-strong">
                <i data-lucide="message-circle" className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true"></i>
                <span>[Nomor WhatsApp Resmi]</span>
              </li>
              <li className="flex items-start gap-gutter-sm font-body text-body-sm text-border-strong">
                <i data-lucide="mail" className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true"></i>
                <span>[Alamat Email Resmi]</span>
              </li>
              <li className="flex items-start gap-gutter-sm font-body text-body-sm text-border-strong">
                <i data-lucide="map-pin" className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true"></i>
                <span>[Alamat Perusahaan]</span>
              </li>
              <li className="flex items-start gap-gutter-sm font-body text-body-sm text-border-strong">
                <i data-lucide="globe" className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true"></i>
                <span>[Media Sosial Resmi]</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-border/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-border-strong">
            Copyright © <span id="footer-year">2026</span> SIMS EdTech Indonesia. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <a href="#kontak" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
              Kebijakan Privasi
            </a>
            <a href="#kontak" className="font-body text-body-sm text-border-strong hover:text-accent transition-colors duration-state-change">
              Syarat dan Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

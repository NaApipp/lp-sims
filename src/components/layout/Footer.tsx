import Image from 'next/image'
import Link from 'next/link'
import { MessageSquare, Mail, MapPin, Globe, Clock } from 'lucide-react'

const CONTACT_INFO = {
  whatsapp: '+62 812-2890-4410',
  whatsappHref: 'https://wa.me/6281228904410',
  email: 'halo@sims-edtech.id',
  address: 'Jl. Pemuda No. 114, Semarang, Jawa Tengah 50132',
  hours: 'Sen–Jum 08.00–17.00 WIB • Sab 09.00–13.00 WIB',
  website: 'dashboard.belajar.id',
}

export default function Footer() {
  return (
    <footer className="bg-[#071324] text-slate-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="inline-flex items-center gap-3.5">
              <Image
                src="/images/sims-app-icon.png"
                alt="Logo SIMS"
                width={52}
                height={52}
                className="w-13 h-13 rounded-xl object-contain shrink-0 ring-1 ring-white/15"
              />
              <span className="leading-tight">
                <span className="block font-display text-2xl font-bold tracking-tight text-white">
                  SIMS
                </span>
                <span className="block text-xs font-medium text-slate-200">
                  Sistem Informasi Manajemen Sekolah
                </span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Solusi teknologi digital untuk membantu institusi pendidikan mengelola administrasi dan operasional sekolah secara lebih efektif dan terintegrasi.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Navigasi</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition">Beranda</a></li>
              <li><a href="#tentang" className="hover:text-white transition">Tentang Kami</a></li>
              <li><a href="#visi-misi" className="hover:text-white transition">Visi &amp; Misi</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Fitur Utama</a></li>
              <li><a href="#testimoni" className="hover:text-white transition">Testimoni</a></li>
              <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Layanan</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#fitur" className="hover:text-white transition">Sistem Informasi Manajemen Sekolah</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Manajemen Data Siswa</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Presensi dan Kehadiran</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Administrasi Akademik</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Laporan Sekolah</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Hubungi Kami</h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <MessageSquare className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <a href={CONTACT_INFO.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-white transition">
                  {CONTACT_INFO.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.hours}</span>
              </li>
              <li className="flex items-start gap-2">
                <Globe className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.website}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>Copyright &copy; 2026 SIMS EdTech Indonesia. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/kebijakan-privasi" className="hover:text-white transition">
              Kebijakan Privasi
            </Link>
            <Link href="/syarat-dan-ketentuan" className="hover:text-white transition">
              Syarat dan Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
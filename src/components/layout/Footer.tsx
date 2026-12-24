import Link from 'next/link'
import { Layers, MessageSquare, Mail, MapPin, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#071324] text-slate-300 pt-14 pb-8 px-gutter-md md:px-page-margin">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </span>
              <span className="font-headline text-title-md font-bold text-white">SIMS</span>
            </a>
            <p className="font-body text-body-xs text-slate-400 leading-relaxed max-w-xs">
              Solusi teknologi digital untuk membantu institusi pendidikan mengelola administrasi dan operasional sekolah secara lebih efektif dan terintegrasi.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-headline text-label-md font-semibold text-white">Navigasi</h3>
            <ul className="space-y-2 text-body-xs">
              <li><a href="#" className="hover:text-white transition">Beranda</a></li>
              <li><a href="#tentang" className="hover:text-white transition">Tentang Kami</a></li>
              <li><a href="#visi-misi" className="hover:text-white transition">Visi &amp; Misi</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Fitur Utama</a></li>
              <li><a href="#testimoni" className="hover:text-white transition">Testimoni</a></li>
              <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-headline text-label-md font-semibold text-white">Layanan</h3>
            <ul className="space-y-2 text-body-xs">
              <li><a href="#fitur" className="hover:text-white transition">Sistem Informasi Manajemen Sekolah</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Manajemen Data Siswa</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Presensi dan Kehadiran</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Administrasi Akademik</a></li>
              <li><a href="#fitur" className="hover:text-white transition">Laporan Sekolah</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-headline text-label-md font-semibold text-white">Hubungi Kami</h3>
            <ul className="space-y-2.5 text-body-xs">
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-sky-400 shrink-0" />
                <span>[Nomor Whatsapp Resmi]</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>[Alamat Email Resmi]</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>[Alamat Perusahaan]</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                <span>[Media Sosial Resmi]</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-xs text-slate-400">
          <p>Copyright &copy; 2026 SIMS EdTech Indonesia. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/kebijakan-privasi" className="hover:text-white transition">
              Kebijakan Privasi
            </Link>
            <Link href="/syarat-dan-ketentuan" className="hover:text-white transition">
              Syarat dan Ketentuan
            </Link>
            <Link href="/admin/login" className="text-sky-400 hover:text-sky-300 font-medium transition">
              Login Admin Sistem
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
'use client'

import { useEffect, useState } from 'react'
import { siteConfig } from '@/config/site'

export default function ContactSection() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons()
    }
  }, [])

  const [alert, setAlert] = useState<{ show: boolean; title: string; desc: string; type: 'success' | 'error' } | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    const payload: Record<string, string> = {}
    let firstInvalid: any = null
    let valid = true

    const fields: Array<{ id: string; name: string; msg: string; isSelect?: boolean; isTextarea?: boolean }> = [
      { id: 'contact-name', name: 'nama_lengkap', msg: 'Nama lengkap wajib diisi.' },
      { id: 'contact-school', name: 'nama_sekolah', msg: 'Nama sekolah atau institusi wajib diisi.' },
      { id: 'contact-level', name: 'jenjang', msg: 'Pilih jenjang pendidikan sekolah Anda.', isSelect: true },
      { id: 'contact-channel', name: 'kontak', msg: 'Email atau nomor WhatsApp wajib diisi.' },
      { id: 'contact-message', name: 'pesan', msg: 'Pesan atau kebutuhan konsultasi wajib diisi.', isTextarea: true },
    ]

    fields.forEach((f) => {
      const el = document.getElementById(f.id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
      const errEl = document.getElementById('error-' + f.id)
      if (!el || !errEl) return
      const value = el.value.trim()
      payload[f.name] = value
      if (!value) {
        errEl.textContent = f.msg
        errEl.classList.remove('hidden')
        el.classList.add('border-error')
        if (!firstInvalid) firstInvalid = el as any
        valid = false
      } else {
        errEl.classList.add('hidden')
        el.classList.remove('border-error')
      }
    })

    if (!valid) {
      if (firstInvalid) firstInvalid.focus()
      return
    }

    setLoading(true)
    try {
      const res = await fetch('https://api-sims-v2.vercel.app/api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Gagal mengirim permintaan')
      setAlert({
        show: true,
        title: 'Permintaan konsultasi berhasil dikirim.',
        desc: `Tim SIMS akan menghubungi ${payload.nama_sekolah} melalui ${payload.kontak}.`,
        type: 'success',
      })
      ;(e.currentTarget as HTMLFormElement).reset()
    } catch (_err) {
      setAlert({
        show: true,
        title: 'Pengiriman gagal diproses.',
        desc: 'Silakan periksa koneksi atau hubungi tim kami melalui kontak resmi di samping.',
        type: 'error',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="kontak" className="pt-section-sm md:pt-section-lg pb-section-sm md:pb-section-lg px-gutter-md md:px-page-margin">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-lg">
        <div className="lg:col-span-5 flex flex-col items-start text-left gap-gutter-md">
          <div className="mb-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-lg text-text-primary">Hubungi Kami</h3>
            <p className="font-body text-body-sm text-text-secondary">
              Silakan mengisi formulir berikut untuk memulai konsultasi mengenai kebutuhan sistem informasi sekolah Anda.
            </p>
          </div>

          <ul className="flex flex-col gap-gutter-md">
            <li className="flex items-start gap-gutter-md py-gutter-md">
              <i data-lucide="message-circle" className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true"></i>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-text-secondary">WhatsApp</span>
                <span className="font-body text-body-md text-text-primary">{siteConfig.kontak.whatsapp}</span>
              </div>
            </li>
            <li className="flex items-start gap-gutter-md py-gutter-md">
              <i data-lucide="mail" className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true"></i>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-text-secondary">Email</span>
                <span className="font-body text-body-md text-text-primary">{siteConfig.kontak.email}</span>
              </div>
            </li>
            <li className="flex items-start gap-gutter-md py-gutter-md">
              <i data-lucide="map-pin" className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true"></i>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-text-secondary">Alamat</span>
                <span className="font-body text-body-md text-text-primary">{siteConfig.kontak.alamat}</span>
              </div>
            </li>
            <li className="flex items-start gap-gutter-md py-gutter-md">
              <i data-lucide="clock" className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true"></i>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-text-secondary">Jam Operasional</span>
                <span className="font-body text-body-md text-text-primary">{siteConfig.kontak.mediaSosial}</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7 bg-surface border border-border rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm">
          {alert && (
            <div
              role="status"
              aria-live="polite"
              className={`mb-gutter-lg p-gutter-md rounded-md flex items-start gap-gutter-sm ${
                alert.type === 'success'
                  ? 'bg-success-soft text-on-success-soft border border-border'
                  : 'bg-error/10 text-on-error border border-error'
              }`}
            >
              <i
                data-lucide={alert.type === 'success' ? 'check-circle-2' : 'alert-circle'}
                className={`w-5 h-5 shrink-0 mt-0.5 ${alert.type === 'success' ? 'text-success' : 'text-error'}`}
                aria-hidden="true"
              ></i>
              <div className="flex flex-col gap-0.5">
                <p className="font-label text-label-md">{alert.title}</p>
                <p className="font-body text-body-sm">{alert.desc}</p>
              </div>
            </div>
          )}

          <form id="sims-contact-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="mb-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-lg text-text-primary">Formulir Permintaan Konsultasi</h3>
              <p className="font-body text-body-sm text-text-secondary">
                Lengkapi detail institusi Anda agar tim kami dapat menyiapkan sesi demo yang relevan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="contact-name" className="font-label text-label-md text-text-primary">
                  Nama Lengkap <span className="text-error" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="nama_lengkap"
                  type="text"
                  required
                  placeholder="Contoh: Drs. Hendra Wijaya"
                  className="w-full px-gutter-md py-2.5 rounded-md bg-surface text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors duration-state-change"
                />
                <span id="error-contact-name" className="hidden font-body text-label-sm text-error"></span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="contact-school" className="font-label text-label-md text-text-primary">
                  Nama Sekolah atau Institusi <span className="text-error" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-school"
                  name="nama_sekolah"
                  type="text"
                  required
                  placeholder="Contoh: SMA Negeri 1 Nusantara"
                  className="w-full px-gutter-md py-2.5 rounded-md bg-surface text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors duration-state-change"
                />
                <span id="error-contact-school" className="hidden font-body text-label-sm text-error"></span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="contact-level" className="font-label text-label-md text-text-primary">
                  Jenjang Pendidikan <span className="text-error" aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-level"
                  name="jenjang"
                  required
                  className="w-full px-gutter-md py-2.5 rounded-md bg-surface text-text-primary border border-border font-body text-body-md focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors duration-state-change"
                >
                  <option value="">Pilih jenjang pendidikan</option>
                  <option value="SD">SD / Madrasah Ibtidaiyah</option>
                  <option value="SMP">SMP / Madrasah Tsanawiyah</option>
                  <option value="SMA">SMA / SMK / Madrasah Aliyah</option>
                </select>
                <span id="error-contact-level" className="hidden font-body text-label-sm text-error"></span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="contact-channel" className="font-label text-label-md text-text-primary">
                  Email atau Nomor WhatsApp <span className="text-error" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-channel"
                  name="kontak"
                  type="text"
                  required
                  placeholder="Email institusi atau nomor WhatsApp aktif"
                  className="w-full px-gutter-md py-2.5 rounded-md bg-surface text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors duration-state-change"
                />
                <span id="error-contact-channel" className="hidden font-body text-label-sm text-error"></span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="contact-message" className="font-label text-label-md text-text-primary">
                Pesan atau Kebutuhan Konsultasi <span className="text-error" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="pesan"
                rows={4}
                required
                placeholder="Ceritakan jumlah siswa, modul yang dibutuhkan, atau target jadwal implementasi..."
                className="w-full px-gutter-md py-2.5 rounded-md bg-surface text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors duration-state-change"
              ></textarea>
              <span id="error-contact-message" className="hidden font-body text-label-sm text-error"></span>
            </div>

            <div className="pt-gutter-xs flex items-center justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-primary text-on-primary shadow-sm hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors transition-transform duration-state-change ease-state-change cursor-pointer disabled:opacity-70"
              >
                {loading ? 'Mengirim...' : 'Kirim Permintaan Konsultasi'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

'use client'

import { FormEvent, useState } from 'react'
import { MessageSquare, Mail, MapPin, Clock, Send } from 'lucide-react'

const API_ENDPOINT = 'https://api-sims-v2.vercel.app/api/message'

const CONTACT_DETAILS = {
  whatsapp: '+62 812-2890-4410',
  whatsappHref: 'https://wa.me/6281228904410',
  email: 'halo@sims-edtech.id',
  address: 'Jl. Pemuda No. 114, Sekayu, Semarang Tengah, Jawa Tengah 50132',
  hours: 'Senin – Jumat, 08.00 – 17.00 WIB (Sabtu: 09.00 – 13.00 WIB)',
}

interface CreateMessagePayload {
  fullName: string
  contact: string
  schoolName: string
  educationLevel: string
  notes: string
}

interface ApiValidationError {
  field?: string
  message?: string
}

interface CreateMessageResponse {
  success?: boolean
  message_tittle?: string
  message?: string
  errors?: ApiValidationError[]
}

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedbackTitle, setFeedbackTitle] = useState('')
  const [feedbackMessage, setFeedbackMessage] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setFeedbackTitle('')
    setFeedbackMessage('')

    const form = e.currentTarget
    const data = new FormData(form)

    const payload: CreateMessagePayload = {
      fullName: String(data.get('fullName') ?? '').trim(),
      contact: String(data.get('contact') ?? '').trim(),
      schoolName: String(data.get('schoolName') ?? '').trim(),
      educationLevel: String(data.get('educationLevel') ?? '').trim(),
      notes: String(data.get('notes') ?? '').trim(),
    }

    try {
      const res = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const body = (await res.json().catch(() => null)) as CreateMessageResponse | null

      if (!res.ok || body?.success === false) {
        const detail =
          body?.errors
            ?.map((item) => item.message)
            .filter(Boolean)
            .join(' ') ||
          body?.message ||
          'Validasi gagal atau field wajib belum lengkap.'

        setStatus('error')
        setFeedbackTitle(body?.message_tittle ?? 'Pengiriman Gagal')
        setFeedbackMessage(detail)
        return
      }

      setStatus('success')
      setFeedbackTitle(body?.message_tittle ?? 'Permintaan berhasil dikirim!')
      setFeedbackMessage(
        body?.message ?? 'Terima kasih. Tim kami akan segera menghubungi Anda.'
      )
      form.reset()
    } catch {
      setStatus('error')
      setFeedbackTitle('Koneksi Bermasalah')
      setFeedbackMessage('Gagal terhubung ke server. Silakan coba lagi beberapa saat lagi.')
    }
  }

  return (
    <section
      id="kontak"
      className="py-16 md:py-20 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              Diskusikan Kebutuhan Digitalisasi Sekolah Anda
            </h2>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              Kami siap membantu sekolah Anda menemukan solusi Sistem Informasi Manajemen Sekolah yang sesuai dengan kebutuhan administrasi dan operasional pendidikan.
            </p>
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            <div className="py-4 flex items-start gap-3">
              <MessageSquare className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-text-secondary">Whatsapp</p>
                <a
                  href={CONTACT_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-text-primary hover:text-primary transition-colors mt-0.5 inline-block"
                >
                  {CONTACT_DETAILS.whatsapp}
                </a>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-text-secondary">Email</p>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="font-semibold text-text-primary hover:text-primary transition-colors mt-0.5 inline-block"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-text-secondary">Alamat</p>
                <p className="font-semibold text-text-primary mt-0.5">
                  {CONTACT_DETAILS.address}
                </p>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-text-secondary">Jam Operasional</p>
                <p className="font-semibold text-text-primary mt-0.5">
                  {CONTACT_DETAILS.hours}
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-4"
        >
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-text-primary">
              Formulir Permintaan Konsultasi
            </h3>
            <p className="text-sm text-text-secondary">
              Lengkapi detail institusi Anda agar tim kami dapat menyiapkan sesi demo yang relevan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 text-xs font-semibold text-text-primary">
              <span>Nama Lengkap *</span>
              <input
                name="fullName"
                required
                placeholder="Contoh: Drs. Hendra Wijaya"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-text-primary"
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-text-primary">
              <span>Nama Sekolah atau Institusi *</span>
              <input
                name="schoolName"
                required
                placeholder="Contoh: SMA Negeri 1 Nusantara"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-text-primary"
              />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-text-primary">
              <span>Jenjang Pendidikan *</span>
              <select
                name="educationLevel"
                required
                defaultValue=""
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-text-primary"
              >
                <option value="" disabled>Pilih jenjang pendidikan</option>
                <option value="SD">SD / MI</option>
                <option value="SMP">SMP / MTs</option>
                <option value="SMA">SMA / MA</option>
                <option value="SMK">SMK</option>
                <option value="YAYASAN">Yayasan</option>
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-text-primary">
              <span>Email atau Nomor WhatsApp *</span>
              <input
                name="contact"
                required
                placeholder="Contoh: 081234567890"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-text-primary"
              />
            </label>
          </div>

          <label className="block space-y-1.5 text-xs font-semibold text-text-primary">
            <span>Pesan atau Kebutuhan Konsultasi *</span>
            <textarea
              name="notes"
              rows={4}
              required
              placeholder="Ceritakan jumlah siswa, modul yang dibutuhkan, atau target jadwal implementasi..."
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-text-primary"
            />
          </label>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary hover:opacity-95 disabled:opacity-60 transition"
            >
              <Send className="w-4 h-4" />
              {status === 'loading' ? 'Mengirim...' : 'Kirim Permintaan Konsultasi'}
            </button>
          </div>

          {feedbackMessage && (
            <div
              role="status"
              className={`rounded-lg border px-4 py-3 text-xs ${
                status === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {feedbackTitle && <p className="font-semibold">{feedbackTitle}</p>}
              <p className="mt-0.5">{feedbackMessage}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
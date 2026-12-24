'use client'

import { FormEvent, useState } from 'react'
import { MessageSquare, Mail, MapPin, Clock, Send } from 'lucide-react'

const API_ENDPOINT = 'https://api-sims-v2.vercel.app/api/message'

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
      className="py-section-sm md:py-section-lg px-gutter-md md:px-page-margin bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <h2 className="font-headline text-display-sm md:text-headline-md font-bold text-text-primary leading-tight">
              Diskusikan Kebutuhan Digitalisasi Sekolah Anda
            </h2>
            <p className="font-body text-body-sm text-text-secondary leading-relaxed">
              Kami siap membantu sekolah Anda menemukan solusi Sistem Informasi Manajemen Sekolah yang sesuai dengan kebutuhan administrasi dan operasional pendidikan.
            </p>
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            <div className="py-4 flex items-start gap-3">
              <MessageSquare className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-body-xs">
                <p className="font-label text-text-secondary">Whatsapp</p>
                <p className="font-label font-semibold text-text-primary mt-0.5">[Nomor Whatsapp Resmi]</p>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-body-xs">
                <p className="font-label text-text-secondary">Email</p>
                <p className="font-label font-semibold text-text-primary mt-0.5">[Alamat Email Resmi]</p>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-body-xs">
                <p className="font-label text-text-secondary">Alamat</p>
                <p className="font-label font-semibold text-text-primary mt-0.5">[Alamat Perusahaan]</p>
              </div>
            </div>
            <div className="py-4 flex items-start gap-3">
              <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-body-xs">
                <p className="font-label text-text-secondary">Jam Operasional</p>
                <p className="font-label font-semibold text-text-primary mt-0.5">[Jam Operasional]</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-border bg-surface p-6 md:p-8 space-y-4"
        >
          <div className="space-y-1">
            <h3 className="font-headline text-title-md font-bold text-text-primary">
              Formulir Permintaan Konsultasi
            </h3>
            <p className="font-body text-body-xs text-text-secondary">
              Lengkapi detail institusi Anda agar tim kami dapat menyiapkan sesi demo yang relevan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 text-body-xs font-label font-semibold text-text-primary">
              <span>Nama Lengkap *</span>
              <input
                name="fullName"
                required
                placeholder="Contoh: Drs. Hendra Wijaya"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-body-sm font-normal text-text-primary"
              />
            </label>
            <label className="space-y-1.5 text-body-xs font-label font-semibold text-text-primary">
              <span>Nama Sekolah atau Institusi *</span>
              <input
                name="schoolName"
                required
                placeholder="Contoh: SMA Negeri 1 Nusantara"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-body-sm font-normal text-text-primary"
              />
            </label>
            <label className="space-y-1.5 text-body-xs font-label font-semibold text-text-primary">
              <span>Jenjang Pendidikan *</span>
              <select
                name="educationLevel"
                required
                defaultValue=""
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-body-sm font-normal text-text-primary"
              >
                <option value="" disabled>Pilih jenjang pendidikan</option>
                <option value="SD">SD / MI</option>
                <option value="SMP">SMP / MTs</option>
                <option value="SMA">SMA / MA</option>
                <option value="SMK">SMK</option>
                <option value="YAYASAN">Yayasan</option>
              </select>
            </label>
            <label className="space-y-1.5 text-body-xs font-label font-semibold text-text-primary">
              <span>Email atau Nomor WhatsApp *</span>
              <input
                name="contact"
                required
                placeholder="Contoh: 081234567890"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-body-sm font-normal text-text-primary"
              />
            </label>
          </div>

          <label className="block space-y-1.5 text-body-xs font-label font-semibold text-text-primary">
            <span>Pesan atau Kebutuhan Konsultasi *</span>
            <textarea
              name="notes"
              rows={4}
              required
              placeholder="Ceritakan jumlah siswa, modul yang dibutuhkan, atau target jadwal implementasi..."
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-body-sm font-normal text-text-primary"
            />
          </label>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-label text-label-sm font-semibold text-on-primary hover:opacity-95 disabled:opacity-60 transition"
            >
              <Send className="w-4 h-4" />
              {status === 'loading' ? 'Mengirim...' : 'Kirim Permintaan Konsultasi'}
            </button>
          </div>

          {feedbackMessage && (
            <div
              role="status"
              className={`rounded-lg border px-4 py-3 text-body-xs ${
                status === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {feedbackTitle && <p className="font-label font-semibold">{feedbackTitle}</p>}
              <p className="mt-0.5">{feedbackMessage}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
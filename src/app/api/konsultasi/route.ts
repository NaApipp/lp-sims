import { NextResponse } from 'next/server'
import { z } from 'zod'
import dbConnect from '@/lib/db'
import Consultation from '@/models/Consultation'

const rateLimitMap = new Map<string, { count: number; reset: number }>()

function rateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now()
  const windowMs = 60 * 1000 // 1 menit
  const maxRequests = 5

  const record = rateLimitMap.get(ip)
  if (!record || now > record.reset) {
    rateLimitMap.set(ip, { count: 1, reset: now + windowMs })
    return { allowed: true }
  }

  if (record.count >= maxRequests) {
    return { allowed: false, retryAfter: Math.ceil((record.reset - now) / 1000) }
  }

  record.count += 1
  return { allowed: true }
}

const schema = z.object({
  nama_lengkap: z.string().min(2, 'Nama lengkap minimal 2 karakter'),
  nama_sekolah: z.string().min(2, 'Nama sekolah minimal 2 karakter'),
  jenjang: z.enum(['SD', 'SMP', 'SMA']),
  kontak: z.string().min(5),
  pesan: z.string().min(10),
})

export async function POST(req: Request) {
  try {
    // Honeypot field
    const body = await req.json()
    if (body.website || body.url) {
      return NextResponse.json(
        { error: 'Permintaan tidak valid' },
        { status: 400 }
      )
    }

    // Rate limit
    const forwarded = req.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown'
    const limit = rateLimit(ip)
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Terlalu banyak permintaan. Coba lagi dalam ${limit.retryAfter} detik.` },
        { status: 429 }
      )
    }

    // Validasi Zod
    const validated = schema.parse(body)

    await dbConnect()
    await Consultation.create({
      namaLengkap: validated.nama_lengkap,
      namaSekolah: validated.nama_sekolah,
      jenjang: validated.jenjang,
      kontak: validated.kontak,
      pesan: validated.pesan,
      status: 'baru',
    })

    try {
      await fetch('https://api-sims-v2.vercel.app/api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      })
    } catch (e) {
      // Ignore external sync error
    }

    return NextResponse.json(
      { message: 'Permintaan konsultasi berhasil disimpan' },
      { status: 201 }
    )
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validasi gagal', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error.message || 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
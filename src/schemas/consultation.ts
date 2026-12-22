import { z } from 'zod'

export const consultationSchema = z.object({
  nama_lengkap: z.string().min(2, 'Nama lengkap minimal 2 karakter'),
  nama_sekolah: z.string().min(2, 'Nama sekolah minimal 2 karakter'),
  jenjang: z.enum(['SD', 'SMP', 'SMA'], {
    required_error: 'Pilih jenjang pendidikan',
  }),
  kontak: z.string().min(5, 'Email atau nomor WhatsApp minimal 5 karakter'),
  pesan: z.string().min(10, 'Pesan minimal 10 karakter'),
})

export type ConsultationInput = z.infer<typeof consultationSchema>
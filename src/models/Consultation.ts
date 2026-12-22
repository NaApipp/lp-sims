import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IConsultation extends Document {
  namaLengkap: string
  namaSekolah: string
  jenjang: 'SD' | 'SMP' | 'SMA'
  kontak: string
  pesan: string
  status: 'baru' | 'diproses' | 'selesai'
  createdAt: Date
  updatedAt: Date
}

const consultationSchema = new Schema<IConsultation>(
  {
    namaLengkap: { type: String, required: true, trim: true },
    namaSekolah: { type: String, required: true, trim: true },
    jenjang: {
      type: String,
      enum: ['SD', 'SMP', 'SMA'],
      required: true,
    },
    kontak: { type: String, required: true, trim: true },
    pesan: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['baru', 'diproses', 'selesai'],
      default: 'baru',
    },
  },
  { timestamps: true }
)

consultationSchema.index({ createdAt: -1 })
consultationSchema.index({ status: 1 })

const Consultation: Model<IConsultation> =
  mongoose.models.Consultation ||
  mongoose.model<IConsultation>('Consultation', consultationSchema)

export default Consultation
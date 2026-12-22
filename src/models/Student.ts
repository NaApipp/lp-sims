import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IStudent extends Document {
  nis: string
  nisn?: string
  name: string
  classId: mongoose.Types.ObjectId
  gender: 'laki-laki' | 'perempuan'
  birthDate: Date
  address: string
  parentName: string
  parentPhone: string
  parentEmail?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const studentSchema = new Schema<IStudent>(
  {
    nis: { type: String, required: true, unique: true, trim: true },
    nisn: { type: String, sparse: true, trim: true },
    name: { type: String, required: true, trim: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    gender: { type: String, enum: ['laki-laki', 'perempuan'], required: true },
    birthDate: { type: Date, required: true },
    address: { type: String, required: true },
    parentName: { type: String, required: true },
    parentPhone: { type: String, required: true },
    parentEmail: { type: String, lowercase: true, trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

studentSchema.index({ nis: 1 }, { unique: true })
studentSchema.index({ nisn: 1 }, { sparse: true, unique: true })
studentSchema.index({ classId: 1 })

const Student: Model<IStudent> =
  mongoose.models.Student || mongoose.model<IStudent>('Student', studentSchema)

export default Student
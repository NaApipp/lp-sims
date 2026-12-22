import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ITeacher extends Document {
  nip: string
  name: string
  subjectIds: mongoose.Types.ObjectId[]
  classId?: mongoose.Types.ObjectId
  phone: string
  email?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const teacherSchema = new Schema<ITeacher>(
  {
    nip: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    subjectIds: [{ type: Schema.Types.ObjectId, ref: 'Subject' }],
    classId: { type: Schema.Types.ObjectId, ref: 'Class' },
    phone: { type: String, required: true },
    email: { type: String, lowercase: true, trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

teacherSchema.index({ nip: 1 }, { unique: true })

const Teacher: Model<ITeacher> =
  mongoose.models.Teacher || mongoose.model<ITeacher>('Teacher', teacherSchema)

export default Teacher
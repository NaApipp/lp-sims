import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IClass extends Document {
  name: string
  level: string
  homeroomTeacherId?: mongoose.Types.ObjectId
  academicYear: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const classSchema = new Schema<IClass>(
  {
    name: { type: String, required: true, trim: true },
    level: { type: String, required: true, trim: true },
    homeroomTeacherId: { type: Schema.Types.ObjectId, ref: 'Teacher' },
    academicYear: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

classSchema.index({ name: 1, academicYear: 1 }, { unique: true })

const ClassModel: Model<IClass> =
  mongoose.models.Class || mongoose.model<IClass>('Class', classSchema)

export default ClassModel
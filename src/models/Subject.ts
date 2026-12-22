import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ISubject extends Document {
  name: string
  code: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

const subjectSchema = new Schema<ISubject>(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true, uppercase: true },
    description: { type: String, trim: true },
  },
  { timestamps: true }
)

subjectSchema.index({ code: 1 }, { unique: true })

const Subject: Model<ISubject> =
  mongoose.models.Subject || mongoose.model<ISubject>('Subject', subjectSchema)

export default Subject
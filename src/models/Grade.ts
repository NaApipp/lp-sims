import mongoose, { Schema, Document, Model } from 'mongoose'

export type GradeType = 'uh' | 'uts' | 'uas' | 'tugas'

export interface IGrade extends Document {
  studentId: mongoose.Types.ObjectId
  subjectId: mongoose.Types.ObjectId
  classId: mongoose.Types.ObjectId
  type: GradeType
  value: number
  academicYear: string
  semester: number
  createdBy: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const gradeSchema = new Schema<IGrade>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    type: { type: String, enum: ['uh', 'uts', 'uas', 'tugas'], required: true },
    value: { type: Number, required: true, min: 0, max: 100 },
    academicYear: { type: String, required: true, trim: true },
    semester: { type: Number, required: true, min: 1, max: 2 },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
)

gradeSchema.index({ studentId: 1, subjectId: 1, academicYear: 1, semester: 1 })
gradeSchema.index({ classId: 1, subjectId: 1 })

const Grade: Model<IGrade> =
  mongoose.models.Grade || mongoose.model<IGrade>('Grade', gradeSchema)

export default Grade
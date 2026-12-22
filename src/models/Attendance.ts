import mongoose, { Schema, Document, Model } from 'mongoose'

export type AttendanceStatus = 'hadir' | 'izin' | 'sakit' | 'alpa'

export interface IAttendance extends Document {
  studentId: mongoose.Types.ObjectId
  classId: mongoose.Types.ObjectId
  date: Date
  period: number
  status: AttendanceStatus
  note?: string
  createdBy: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const attendanceSchema = new Schema<IAttendance>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    date: { type: Date, required: true },
    period: { type: Number, required: true, min: 1, max: 10 },
    status: {
      type: String,
      enum: ['hadir', 'izin', 'sakit', 'alpa'],
      required: true,
    },
    note: { type: String, trim: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
)

attendanceSchema.index(
  { studentId: 1, date: 1, period: 1 },
  { unique: true }
)
attendanceSchema.index({ classId: 1, date: 1 })
attendanceSchema.index({ date: 1 })

const Attendance: Model<IAttendance> =
  mongoose.models.Attendance ||
  mongoose.model<IAttendance>('Attendance', attendanceSchema)

export default Attendance
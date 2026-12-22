import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ISetting extends Document {
  key: string
  value: string
  createdAt: Date
  updatedAt: Date
}

const settingSchema = new Schema<ISetting>(
  {
    key: { type: String, required: true, unique: true, trim: true },
    value: { type: String, required: true },
  },
  { timestamps: true }
)

settingSchema.index({ key: 1 }, { unique: true })

const Setting: Model<ISetting> =
  mongoose.models.Setting || mongoose.model<ISetting>('Setting', settingSchema)

export default Setting
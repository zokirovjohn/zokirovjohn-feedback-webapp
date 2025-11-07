import mongoose, { Schema, type Document } from "mongoose"

interface IFAQ extends Document {
  question: string
  answer: string
  order: number
  published: boolean
  createdAt: Date
}

const faqSchema = new Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  order: { type: Number, default: 0 },
  published: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
})

export const FAQ = mongoose.models.FAQ || mongoose.model<IFAQ>("FAQ", faqSchema)

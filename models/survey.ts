import mongoose, { Schema, type Document } from "mongoose"

interface ISurvey extends Document {
  title: string
  description: string
  questions: Array<{
    text: string
    options: string[]
  }>
  active: boolean
  respondents: number[]
  responses: number
  createdAt: Date
}

const surveySchema = new Schema({
  title: { type: String, required: true },
  description: String,
  questions: [
    {
      text: { type: String, required: true },
      options: [String],
    },
  ],
  active: { type: Boolean, default: true },
  respondents: [Number],
  responses: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
})

export const Survey = mongoose.models.Survey || mongoose.model<ISurvey>("Survey", surveySchema)

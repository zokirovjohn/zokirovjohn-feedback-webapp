// models/extracurricular.ts
import mongoose from "mongoose"

const ExtracurricularSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["club", "circle"], required: true },
  link: { type: String },
  imageUrl: { type: String, required: true },
  order: { type: Number, default: 0 },
  published: { type: Boolean, default: true },
})

export const Extracurricular =
  mongoose.models.Extracurricular || mongoose.model("Extracurricular", ExtracurricularSchema)
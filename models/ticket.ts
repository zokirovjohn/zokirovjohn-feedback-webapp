import mongoose, { Schema, type Document } from "mongoose"

interface ITicket extends Document {
  userId: number
  title: string
  description: string
  status: string
  createdAt: Date
  updatedAt: Date
}

const ticketSchema = new Schema({
  userId: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ["open", "in_progress", "resolved", "closed"], default: "open" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

export const Ticket = mongoose.models.Ticket || mongoose.model<ITicket>("Ticket", ticketSchema)

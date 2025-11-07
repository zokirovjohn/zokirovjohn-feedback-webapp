import mongoose, { Schema, type Document } from "mongoose"

interface IUser extends Document {
  telegramId: number
  firstName?: string
  lastName?: string
  username?: string
  joinedAt: Date
  ticketsCount: number
  surveysCount: number
  points: number
  status: string
}

const userSchema = new Schema({
  telegramId: { type: Number, required: true, unique: true },
  firstName: String,
  lastName: String,
  username: String,
  joinedAt: { type: Date, default: Date.now },
  ticketsCount: { type: Number, default: 0 },
  surveysCount: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
  status: { type: String, default: "active" },
})

export const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema)

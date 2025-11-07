import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { User } from "@/models/user"

export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const userId = req.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }

    let user = await User.findOne({ telegramId: userId }).lean()

    // Create user if doesn't exist
    if (!user) {
      const newUser = new User({
        telegramId: userId,
        joinedAt: new Date(),
        ticketsCount: 0,
        surveysCount: 0,
        points: 0,
        status: "active",
      })
      await newUser.save()
      user = newUser.toObject()
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error("Fetch profile error:", error)
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB()

    const { userId, ...updateData } = await req.json()

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }

    const user = await User.findOneAndUpdate({ telegramId: userId }, updateData, { new: true, upsert: true }).lean()

    return NextResponse.json(user)
  } catch (error) {
    console.error("Update profile error:", error)
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 })
  }
}

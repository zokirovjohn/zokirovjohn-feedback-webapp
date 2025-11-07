import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Ticket } from "@/models/ticket"
import { User } from "@/models/user"

export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const userId = req.nextUrl.searchParams.get("userId")

    const tickets = await Ticket.find({ userId }).sort({ createdAt: -1 }).lean()

    return NextResponse.json(tickets)
  } catch (error) {
    console.error("Fetch tickets error:", error)
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()

    const { userId, title, description } = await req.json()

    if (!userId || !title || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const ticket = new Ticket({
      userId,
      title,
      description,
      status: "open",
      createdAt: new Date(),
    })

    await ticket.save()

    // Update user ticket count
    await User.updateOne({ telegramId: userId }, { $inc: { ticketsCount: 1 } })

    return NextResponse.json(ticket, { status: 201 })
  } catch (error) {
    console.error("Create ticket error:", error)
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 })
  }
}

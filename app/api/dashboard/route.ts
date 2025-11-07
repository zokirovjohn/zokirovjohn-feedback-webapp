import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Ticket } from "@/models/ticket"
import { Survey } from "@/models/survey"
import { User } from "@/models/user"

export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const userId = req.nextUrl.searchParams.get("userId")

    // Fetch statistics
    const totalUsers = await User.countDocuments()
    const openTickets = await Ticket.countDocuments({ status: { $in: ["open", "in_progress"] } })
    const activeSurveys = await Survey.countDocuments({ active: true })
    const responses = await Survey.aggregate([
      { $match: { active: true } },
      { $group: { _id: null, count: { $sum: "$responses" } } },
    ])

    // Activity data for chart (last 7 days)
    const activityData = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const count = await Ticket.countDocuments({
        createdAt: {
          $gte: new Date(date.setHours(0, 0, 0, 0)),
          $lt: new Date(date.setHours(23, 59, 59, 999)),
        },
      })
      activityData.push({
        day: date.toLocaleDateString("en-US", { weekday: "short" }),
        count,
      })
    }

    // Recent activity
    const recentActivity = await Ticket.find().sort({ createdAt: -1 }).limit(5).select("title action createdAt").lean()

    return NextResponse.json({
      totalUsers,
      openTickets,
      activeSurveys,
      responses: responses[0]?.count || 0,
      activityData,
      recentActivity: recentActivity.map((item: any) => ({
        action: item.title,
        timestamp: new Date(item.createdAt).toLocaleDateString(),
      })),
    })
  } catch (error) {
    console.error("Dashboard error:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}

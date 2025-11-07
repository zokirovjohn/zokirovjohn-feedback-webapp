import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Survey } from "@/models/survey"

export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const userId = req.nextUrl.searchParams.get("userId")

    const surveys = await Survey.find({ active: true }).select("-responses").lean()

    // Check if user has responded to each survey
    const surveysWithStatus = surveys.map((survey: any) => ({
      ...survey,
      hasResponded: survey.respondents?.includes(userId),
    }))

    return NextResponse.json(surveysWithStatus)
  } catch (error) {
    console.error("Fetch surveys error:", error)
    return NextResponse.json({ error: "Failed to fetch surveys" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()

    const body = await req.json()
    const { surveyId, userId, answers } = body

    if (!surveyId || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Add user to respondents and increment response count
    await Survey.updateOne(
      { _id: surveyId },
      {
        $addToSet: { respondents: userId },
        $inc: { responses: 1 },
      },
    )

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("Submit survey error:", error)
    return NextResponse.json({ error: "Failed to submit survey" }, { status: 500 })
  }
}

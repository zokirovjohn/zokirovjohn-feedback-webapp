import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Survey } from "@/models/survey"
import { User } from "@/models/user"

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()

    const { userId, answers } = await req.json()
    const surveyId = params.id

    if (!userId || !answers) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Add user to respondents
    const survey = await Survey.findByIdAndUpdate(
      surveyId,
      {
        $addToSet: { respondents: userId },
        $inc: { responses: 1 },
      },
      { new: true },
    )

    // Update user stats
    await User.updateOne({ telegramId: userId }, { $inc: { surveysCount: 1, points: 10 } })

    return NextResponse.json({ success: true, survey }, { status: 200 })
  } catch (error) {
    console.error("Submit survey error:", error)
    return NextResponse.json({ error: "Failed to submit survey" }, { status: 500 })
  }
}

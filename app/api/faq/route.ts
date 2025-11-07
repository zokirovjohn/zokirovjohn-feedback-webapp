import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { FAQ } from "@/models/faq"

export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const faqs = await FAQ.find({ published: true }).sort({ order: 1 }).lean()

    return NextResponse.json(faqs)
  } catch (error) {
    console.error("Fetch FAQs error:", error)
    return NextResponse.json({ error: "Failed to fetch FAQs" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()

    const { question, answer, order } = await req.json()

    if (!question || !answer) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const faq = new FAQ({
      question,
      answer,
      order: order || 0,
      published: true,
    })

    await faq.save()

    return NextResponse.json(faq, { status: 201 })
  } catch (error) {
    console.error("Create FAQ error:", error)
    return NextResponse.json({ error: "Failed to create FAQ" }, { status: 500 })
  }
}

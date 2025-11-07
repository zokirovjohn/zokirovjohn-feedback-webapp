// app/api/extracurricular/route.ts
import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Extracurricular } from "@/models/extracurricular"

export async function GET() {
  try {
    await connectDB()
    const items = await Extracurricular.find({ published: true })
      .sort({ type: 1, order: 1 })
      .lean()
    return NextResponse.json(items)
  } catch (error) {
    console.error("Fetch extracurricular error:", error)
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()
    const { name, type, link, imageUrl, order } = body

    if (!name || !type || !imageUrl) {
      return NextResponse.json({ error: "Name, type, and imageUrl are required" }, { status: 400 })
    }

    const item = new Extracurricular({
      name,
      type, // 'club' yoki 'circle'
      link,
      imageUrl,
      order: order ?? (await Extracurricular.countDocuments({ type })) + 1,
      published: true,
    })

    await item.save()
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error("Create extracurricular error:", error)
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 })
  }
}
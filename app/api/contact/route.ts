import { NextResponse } from "next/server"
import type { ContactFormData } from "@/types/contact"

export async function POST(request: Request) {
  try {
    const body: ContactFormData = await request.json()

    // In production, send email or save to database
    console.log("Contact form submission:", body)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({ success: true, message: "Contact form submitted successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

import { NextResponse } from "next/server"
import type { LoginCredentials, LoginResponse } from "@/types/auth"

export async function POST(request: Request) {
  try {
    const body: LoginCredentials = await request.json()

    // Mock authentication - in production, validate against database
    if (body.email === "demo@example.com" && body.password === "password") {
      const response: LoginResponse = {
        user: {
          id: "1",
          email: body.email,
          name: "Demo User",
          phone: "+84 123 456 789",
        },
        token: "mock-jwt-token-" + Date.now(),
      }

      return NextResponse.json(response)
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

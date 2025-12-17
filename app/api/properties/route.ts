import { NextResponse } from "next/server"
import type { PropertyListResponse } from "@/types/property"
import { MOCK_PROPERTIES } from "@/constants/mock-data"

export async function GET(request: Request) {
  try {
    console.log("[v0] Properties API called, total mock properties:", MOCK_PROPERTIES.length)

    const { searchParams } = new URL(request.url)

    // Parse filters from query params
    const city = searchParams.get("city")
    const district = searchParams.get("district")
    const minPrice = searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined
    const maxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined
    const types = searchParams.getAll("type")
    const minArea = searchParams.get("minArea") ? Number(searchParams.get("minArea")) : undefined
    const maxArea = searchParams.get("maxArea") ? Number(searchParams.get("maxArea")) : undefined
    const bedrooms = searchParams.get("bedrooms") ? Number(searchParams.get("bedrooms")) : undefined
    const bathrooms = searchParams.get("bathrooms") ? Number(searchParams.get("bathrooms")) : undefined
    const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1
    const limit = searchParams.get("limit") ? Number(searchParams.get("limit")) : 10

    console.log("[v0] Filters:", {
      city,
      district,
      minPrice,
      maxPrice,
      types,
      minArea,
      maxArea,
      bedrooms,
      bathrooms,
      page,
      limit,
    })

    // Filter properties
    const filtered = MOCK_PROPERTIES.filter((property) => {
      if (city && property.location.city !== city) return false
      if (district && property.location.district !== district) return false
      if (minPrice && property.price < minPrice) return false
      if (maxPrice && property.price > maxPrice) return false
      if (types.length > 0 && !types.includes(property.type)) return false
      if (minArea && property.area < minArea) return false
      if (maxArea && property.area > maxArea) return false
      if (bedrooms && property.bedrooms < bedrooms) return false
      if (bathrooms && property.bathrooms < bathrooms) return false
      return true
    })

    console.log("[v0] Filtered properties count:", filtered.length)

    // Pagination
    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const start = (page - 1) * limit
    const end = start + limit
    const properties = filtered.slice(start, end)

    const response: PropertyListResponse = {
      properties,
      total,
      page,
      totalPages,
    }

    console.log("[v0] Returning response:", { total, page, totalPages, propertiesCount: properties.length })

    return NextResponse.json(response)
  } catch (error) {
    console.error("[v0] Error in properties API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export type PropertyType = "apartment" | "house" | "studio" | "room" | "duplex" | "penthouse"

export interface Property {
  id: string
  name: string
  price: number
  location: {
    city: string
    district: string
    ward: string
    address: string
    lat: number
    lng: number
  }
  type: PropertyType
  area: number
  bedrooms: number
  bathrooms: number
  description: string
  features: string[]
  amenities: string[]
  images: string[]
  videos?: string[]
  createdAt: string
  updatedAt: string
}

export interface PropertyFilters {
  city?: string
  district?: string
  ward?: string
  minPrice?: number
  maxPrice?: number
  type?: PropertyType[]
  minArea?: number
  maxArea?: number
  bedrooms?: number
  bathrooms?: number
  page?: number
  limit?: number
}

export interface PropertyListResponse {
  properties: Property[]
  total: number
  page: number
  totalPages: number
}

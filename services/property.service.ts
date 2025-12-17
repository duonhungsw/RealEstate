import type { Property, PropertyFilters, PropertyListResponse } from "@/types/property"
import { fetchApi } from "@/utils/api"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api"

export const propertyService = {
  async getProperties(filters: PropertyFilters = {}): Promise<PropertyListResponse> {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, String(v)))
        } else {
          params.append(key, String(value))
        }
      }
    })

    return fetchApi<PropertyListResponse>(`${API_BASE}/properties?${params.toString()}`)
  },

  async getPropertyById(id: string): Promise<Property> {
    return fetchApi<Property>(`${API_BASE}/properties/${id}`)
  },
}

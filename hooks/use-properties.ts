"use client"

import { useState, useEffect } from "react"
import { MOCK_PROPERTIES } from "@/constants/mock-data"
import type { Property, PropertyFilters, PropertyListResponse } from "@/types/property"

export function useProperties(filters: PropertyFilters = {}) {
  const [data, setData] = useState<PropertyListResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    const fetchProperties = async () => {
      try {
        setLoading(true)
        setError(null)

        let filtered = [...MOCK_PROPERTIES]

        // Filter by location
        if (filters.city) {
          filtered = filtered.filter((p) => p.location.city === filters.city)
        }
        if (filters.district) {
          filtered = filtered.filter((p) => p.location.district === filters.district)
        }
        if (filters.ward) {
          filtered = filtered.filter((p) => p.location.ward === filters.ward)
        }

        // Filter by price
        if (filters.minPrice) {
          filtered = filtered.filter((p) => p.price >= filters.minPrice!)
        }
        if (filters.maxPrice) {
          filtered = filtered.filter((p) => p.price <= filters.maxPrice!)
        }

        // Filter by type
        if (filters.type) {
          filtered = filtered.filter((p) => p.type === filters.type)
        }

        // Filter by area
        if (filters.minArea) {
          filtered = filtered.filter((p) => p.area >= filters.minArea!)
        }
        if (filters.maxArea) {
          filtered = filtered.filter((p) => p.area <= filters.maxArea!)
        }

        // Filter by bedrooms
        if (filters.bedrooms) {
          filtered = filtered.filter((p) => p.bedrooms >= filters.bedrooms!)
        }

        // Pagination
        const page = filters.page || 1
        const limit = filters.limit || 10
        const startIndex = (page - 1) * limit
        const endIndex = startIndex + limit
        const paginatedProperties = filtered.slice(startIndex, endIndex)

        const response: PropertyListResponse = {
          properties: paginatedProperties,
          total: filtered.length,
          page,
          limit,
          totalPages: Math.ceil(filtered.length / limit),
        }

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 300))

        if (mounted) {
          setData(response)
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to fetch properties")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    fetchProperties()

    return () => {
      mounted = false
    }
  }, [JSON.stringify(filters)])

  return { data, loading, error }
}

export function useProperty(id: string) {
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    const fetchProperty = async () => {
      try {
        setLoading(true)
        setError(null)

        const foundProperty = MOCK_PROPERTIES.find((p) => p.id === id)

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 300))

        if (mounted) {
          if (foundProperty) {
            setProperty(foundProperty)
          } else {
            setError("Property not found")
          }
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to fetch property")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    fetchProperty()

    return () => {
      mounted = false
    }
  }, [id])

  return { property, loading, error }
}

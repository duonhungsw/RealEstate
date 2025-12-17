import type { PropertyType } from "@/types/property"

export const PROPERTY_TYPES: { value: PropertyType; labelKey: string }[] = [
  { value: "apartment", labelKey: "propertyType.apartment" },
  { value: "house", labelKey: "propertyType.house" },
  { value: "studio", labelKey: "propertyType.studio" },
  { value: "room", labelKey: "propertyType.room" },
  { value: "duplex", labelKey: "propertyType.duplex" },
  { value: "penthouse", labelKey: "propertyType.penthouse" },
]

export const PRICE_RANGES = [
  { min: 0, max: 5000000, labelKey: "priceRange.under5" },
  { min: 5000000, max: 10000000, labelKey: "priceRange.5to10" },
  { min: 10000000, max: 20000000, labelKey: "priceRange.10to20" },
  { min: 20000000, max: Number.POSITIVE_INFINITY, labelKey: "priceRange.over20" },
]

export const AREA_RANGES = [
  { min: 0, max: 30, labelKey: "areaRange.under30" },
  { min: 30, max: 50, labelKey: "areaRange.30to50" },
  { min: 50, max: 80, labelKey: "areaRange.50to80" },
  { min: 80, max: Number.POSITIVE_INFINITY, labelKey: "areaRange.over80" },
]

export const BEDROOM_OPTIONS = [
  { value: 1, labelKey: "bedrooms.one" },
  { value: 2, labelKey: "bedrooms.two" },
  { value: 3, labelKey: "bedrooms.threePlus" },
]

export const BATHROOM_OPTIONS = [
  { value: 1, labelKey: "bathrooms.one" },
  { value: 2, labelKey: "bathrooms.twoPlus" },
]

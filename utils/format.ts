export function formatPrice(price: number, locale = "vi-VN"): string {
  if (locale === "vi" || locale === "vi-VN") {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  if (locale === "ja" || locale === "ja-JP") {
    return new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(price)
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price / 25000) // rough conversion
}

export function formatArea(area: number): string {
  return `${area}m²`
}

export function formatAddress(location: {
  address?: string
  ward?: string
  district?: string
  city?: string
}): string {
  const parts = [location.address, location.ward, location.district, location.city].filter(Boolean)
  return parts.join(", ")
}

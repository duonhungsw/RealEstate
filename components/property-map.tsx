"use client"

import { useEffect, useRef, useState } from "react"
import { useLocaleStore } from "@/store/locale-store"
import { MapPin } from "lucide-react"

interface PropertyMapProps {
  lat: number
  lng: number
  name: string
}

export function PropertyMap({ lat, lng, name }: PropertyMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const { locale } = useLocaleStore()
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapError, setMapError] = useState(false)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    let isMounted = true

    const loadLeaflet = () => {
      return new Promise<void>((resolve, reject) => {
        // Check if Leaflet is already loaded
        if (typeof window !== "undefined" && (window as any).L) {
          resolve()
          return
        }

        // Load CSS
        if (!document.querySelector('link[href*="leaflet.css"]')) {
          const link = document.createElement("link")
          link.rel = "stylesheet"
          link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          link.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          link.crossOrigin = ""
          document.head.appendChild(link)
        }

        // Load JavaScript
        if (!document.querySelector('script[src*="leaflet.js"]')) {
          const script = document.createElement("script")
          script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
          script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
          script.crossOrigin = ""
          script.onload = () => resolve()
          script.onerror = () => reject(new Error("Failed to load Leaflet"))
          document.head.appendChild(script)
        } else {
          resolve()
        }
      })
    }

    const initMap = async () => {
      try {
        await loadLeaflet()

        if (!isMounted || !mapRef.current) return

        const L = (window as any).L
        if (!L) {
          throw new Error("Leaflet not loaded")
        }

        // Fix icon paths
        delete (L.Icon.Default.prototype as any)._getIconUrl
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        })

        const map = L.map(mapRef.current, {
          center: [lat, lng],
          zoom: 15,
          scrollWheelZoom: false,
        })
        mapInstanceRef.current = map

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
        }).addTo(map)

        const marker = L.marker([lat, lng]).addTo(map)
        marker.bindPopup(`<b>${name}</b>`).openPopup()

        if (isMounted) {
          setMapLoaded(true)
        }
      } catch (error) {
        console.error("[v0] Failed to load map:", error)
        if (isMounted) {
          setMapError(true)
        }
      }
    }

    initMap()

    return () => {
      isMounted = false
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [lat, lng, name])

  if (mapError) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center rounded-lg border bg-muted">
        <MapPin className="mb-4 h-12 w-12 text-muted-foreground" />
        <p className="mb-2 text-sm font-medium">
          {locale === "vi" && "Không thể tải bản đồ"}
          {locale === "en" && "Unable to load map"}
          {locale === "ja" && "地図を読み込めません"}
        </p>
        <p className="text-xs text-muted-foreground">
          {locale === "vi" && `Tọa độ: ${lat}, ${lng}`}
          {locale === "en" && `Coordinates: ${lat}, ${lng}`}
          {locale === "ja" && `座標: ${lat}, ${lng}`}
        </p>
      </div>
    )
  }

  return (
    <div>
      <div ref={mapRef} className="h-[400px] w-full rounded-lg border">
        {!mapLoaded && (
          <div className="flex h-full items-center justify-center bg-muted">
            <div className="text-center">
              <div className="mb-2 inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              <p className="text-sm text-muted-foreground">
                {locale === "vi" && "Đang tải bản đồ..."}
                {locale === "en" && "Loading map..."}
                {locale === "ja" && "地図を読み込んでいます..."}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="mt-2 text-xs text-muted-foreground">
        {locale === "vi" && `Tọa độ: ${lat}, ${lng}`}
        {locale === "en" && `Coordinates: ${lat}, ${lng}`}
        {locale === "ja" && `座標: ${lat}, ${lng}`}
      </div>
    </div>
  )
}

"use client"

import Link from "next/link"
import Image from "next/image"
import type { Property } from "@/types/property"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { formatPrice, formatArea, formatAddress } from "@/utils/format"
import { ROUTES } from "@/constants/routes"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bed, Bath, Maximize, MapPin } from "lucide-react"

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)

  const getPropertyTypeLabel = (type: Property["type"]) => {
    return t(`propertyType.${type}`)
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <Link href={ROUTES.PROPERTY_DETAIL(property.id)}>
        <div className="relative h-56 overflow-hidden bg-muted">
          <Image
            src={property.images[0] || "/placeholder.svg?height=400&width=600"}
            alt={property.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Badge className="absolute left-4 top-4 bg-navy text-white">{getPropertyTypeLabel(property.type)}</Badge>
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={ROUTES.PROPERTY_DETAIL(property.id)}>
          <h3 className="mb-2 text-lg font-semibold text-navy transition-colors line-clamp-1 hover:text-secondary">
            {property.name}
          </h3>
        </Link>

        <div className="mb-3 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="line-clamp-1">{formatAddress(property.location)}</span>
        </div>

        <div className="mb-4 text-2xl font-bold text-secondary">
          {formatPrice(property.price, locale)}
          <span className="text-sm font-normal text-muted-foreground">{t("property.perMonth")}</span>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Maximize className="h-4 w-4" />
            <span>{formatArea(property.area)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            <span>{property.bathrooms}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="border-t p-4">
        <Button
          asChild
          variant="outline"
          className="w-full border-navy text-navy hover:bg-navy hover:text-white bg-transparent"
        >
          <Link href={ROUTES.PROPERTY_DETAIL(property.id)}>{t("common.viewDetails")}</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

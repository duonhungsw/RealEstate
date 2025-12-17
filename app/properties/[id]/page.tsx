"use client"

import { use } from "react"
import { useProperty } from "@/hooks/use-properties"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { formatPrice, formatArea, formatAddress } from "@/utils/format"
import { PropertyGallery } from "@/components/property-gallery"
import { PropertyMap } from "@/components/property-map"
import { ContactModal } from "@/components/contact-modal"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Bed, Bath, Maximize, MapPin, MessageSquare, Check } from "lucide-react"

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  console.log("[v0] Property Detail Page - ID:", id)

  const { property, loading, error } = useProperty(id)
  console.log("[v0] Property Detail - Loading:", loading, "Error:", error, "Property:", property)

  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-navy border-t-transparent" />
          <p className="text-muted-foreground">{t("common.loading")}</p>
        </div>
      </div>
    )
  }

  if (error || !property) {
    console.log("[v0] Property not found - Error:", error)
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="mb-4 text-lg font-semibold text-destructive">
            {locale === "vi" && "Không tìm thấy bất động sản"}
            {locale === "en" && "Property not found"}
            {locale === "ja" && "物件が見つかりません"}
          </p>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  const getPropertyTypeLabel = (type: string) => {
    return t(`propertyType.${type}`)
  }

  return (
    <div className="bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge className="bg-navy text-white">{getPropertyTypeLabel(property.type)}</Badge>
            <span className="text-sm text-muted-foreground">ID: {property.id}</span>
          </div>
          <h1 className="mb-4 text-balance text-3xl font-bold text-navy md:text-4xl">{property.name}</h1>
          <div className="mb-4 flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-5 w-5" />
            <span>{formatAddress(property.location)}</span>
          </div>
          <div className="text-3xl font-bold text-secondary md:text-4xl">
            {formatPrice(property.price, locale)}
            <span className="text-lg font-normal text-muted-foreground">{t("property.perMonth")}</span>
          </div>
        </div>

        {/* Gallery */}
        <PropertyGallery images={property.images} videos={property.videos || []} name={property.name} />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Quick Stats */}
            <Card>
              <CardContent className="flex flex-wrap gap-6 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/10">
                    <Maximize className="h-6 w-6 text-navy" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t("property.area")}</p>
                    <p className="text-lg font-semibold text-navy">{formatArea(property.area)}</p>
                  </div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/10">
                    <Bed className="h-6 w-6 text-navy" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t("property.bedrooms")}</p>
                    <p className="text-lg font-semibold text-navy">{property.bedrooms}</p>
                  </div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/10">
                    <Bath className="h-6 w-6 text-navy" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t("property.bathrooms")}</p>
                    <p className="text-lg font-semibold text-navy">{property.bathrooms}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="text-navy">{t("property.description")}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-pretty leading-relaxed text-muted-foreground">{property.description}</p>
              </CardContent>
            </Card>

            {/* Features */}
            {property.features.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-navy">{t("property.features")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="h-5 w-5 shrink-0 text-secondary" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-navy">{t("property.amenities")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="h-5 w-5 shrink-0 text-secondary" />
                        <span className="text-muted-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Map */}
            <Card>
              <CardHeader>
                <CardTitle className="text-navy">{t("property.map")}</CardTitle>
              </CardHeader>
              <CardContent>
                <PropertyMap lat={property.location.lat} lng={property.location.lng} name={property.name} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <Card>
                <CardHeader>
                  <CardTitle className="text-navy">
                    {locale === "vi" && "Quan tâm căn này?"}
                    {locale === "en" && "Interested in this property?"}
                    {locale === "ja" && "この物件に興味がありますか？"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {locale === "vi" && "Liên hệ với chúng tôi để biết thêm thông tin chi tiết"}
                    {locale === "en" && "Contact us for more information"}
                    {locale === "ja" && "詳細についてお問い合わせください"}
                  </p>
                  <ContactModal propertyId={property.id} propertyName={property.name}>
                    <Button className="w-full gap-2 bg-navy hover:bg-navy/90">
                      <MessageSquare className="h-5 w-5" />
                      {t("common.contact")}
                    </Button>
                  </ContactModal>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

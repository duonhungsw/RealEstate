"use client"

import { useState } from "react"
import type { PropertyFilters as PropertyFiltersType } from "@/types/property"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { PROPERTY_TYPES, PRICE_RANGES, AREA_RANGES, BEDROOM_OPTIONS, BATHROOM_OPTIONS } from "@/constants/property"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Card } from "@/components/ui/card"

interface PropertyFiltersProps {
  filters: PropertyFiltersType
  onFilterChange: (filters: PropertyFiltersType) => void
}

export function PropertyFilters({ filters, onFilterChange }: PropertyFiltersProps) {
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)

  const [localFilters, setLocalFilters] = useState<PropertyFiltersType>(filters)

  const handleApply = () => {
    onFilterChange(localFilters)
  }

  const handleReset = () => {
    const resetFilters: PropertyFiltersType = {}
    setLocalFilters(resetFilters)
    onFilterChange(resetFilters)
  }

  const handleTypeToggle = (type: string, checked: boolean) => {
    const currentTypes = localFilters.type || []
    const newTypes = checked ? [...currentTypes, type as any] : currentTypes.filter((t) => t !== type)
    setLocalFilters({ ...localFilters, type: newTypes.length > 0 ? newTypes : undefined })
  }

  const handlePriceRange = (rangeKey: string) => {
    const range = PRICE_RANGES.find((r) => r.labelKey === rangeKey)
    if (range) {
      setLocalFilters({
        ...localFilters,
        minPrice: range.min > 0 ? range.min : undefined,
        maxPrice: range.max !== Number.POSITIVE_INFINITY ? range.max : undefined,
      })
    }
  }

  const handleAreaRange = (rangeKey: string) => {
    const range = AREA_RANGES.find((r) => r.labelKey === rangeKey)
    if (range) {
      setLocalFilters({
        ...localFilters,
        minArea: range.min > 0 ? range.min : undefined,
        maxArea: range.max !== Number.POSITIVE_INFINITY ? range.max : undefined,
      })
    }
  }

  return (
    <Card className="p-6">
      <h2 className="mb-6 text-xl font-bold text-navy">{t("filter.title")}</h2>

      <div className="space-y-6">
        {/* Location */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-navy">{t("filter.location")}</Label>
          <div className="space-y-3">
            <div>
              <Label htmlFor="city" className="text-xs text-muted-foreground">
                {t("filter.city")}
              </Label>
              <Input
                id="city"
                placeholder={locale === "vi" ? "Nhập tỉnh/thành phố" : locale === "ja" ? "市を入力" : "Enter city"}
                value={localFilters.city || ""}
                onChange={(e) => setLocalFilters({ ...localFilters, city: e.target.value || undefined })}
                className="border-gold/20"
              />
            </div>
            <div>
              <Label htmlFor="district" className="text-xs text-muted-foreground">
                {t("filter.district")}
              </Label>
              <Input
                id="district"
                placeholder={locale === "vi" ? "Nhập quận/huyện" : locale === "ja" ? "区を入力" : "Enter district"}
                value={localFilters.district || ""}
                onChange={(e) => setLocalFilters({ ...localFilters, district: e.target.value || undefined })}
                className="border-gold/20"
              />
            </div>
            <div>
              <Label htmlFor="ward" className="text-xs text-muted-foreground">
                {t("filter.ward")}
              </Label>
              <Input
                id="ward"
                placeholder={locale === "vi" ? "Nhập phường/xã" : locale === "ja" ? "町を入力" : "Enter ward"}
                value={localFilters.ward || ""}
                onChange={(e) => setLocalFilters({ ...localFilters, ward: e.target.value || undefined })}
                className="border-gold/20"
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Price Range */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-navy">{t("filter.priceRange")}</Label>
          <Select onValueChange={handlePriceRange}>
            <SelectTrigger className="border-gold/20">
              <SelectValue
                placeholder={
                  locale === "vi" ? "Chọn khoảng giá" : locale === "ja" ? "価格帯を選択" : "Select price range"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {PRICE_RANGES.map((range) => (
                <SelectItem key={range.labelKey} value={range.labelKey}>
                  {t(range.labelKey)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Property Type */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-navy">{t("filter.propertyType")}</Label>
          <div className="space-y-2">
            {PROPERTY_TYPES.map((type) => (
              <div key={type.value} className="flex items-center space-x-2">
                <Checkbox
                  id={type.value}
                  checked={localFilters.type?.includes(type.value) || false}
                  onCheckedChange={(checked) => handleTypeToggle(type.value, checked as boolean)}
                />
                <label
                  htmlFor={type.value}
                  className="cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {t(type.labelKey)}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Area Range */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-navy">{t("filter.areaRange")}</Label>
          <Select onValueChange={handleAreaRange}>
            <SelectTrigger className="border-gold/20">
              <SelectValue
                placeholder={locale === "vi" ? "Chọn diện tích" : locale === "ja" ? "面積を選択" : "Select area range"}
              />
            </SelectTrigger>
            <SelectContent>
              {AREA_RANGES.map((range) => (
                <SelectItem key={range.labelKey} value={range.labelKey}>
                  {t(range.labelKey)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Rooms */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-navy">{t("filter.rooms")}</Label>
          <div className="space-y-3">
            <div>
              <Label htmlFor="bedrooms" className="text-xs text-muted-foreground">
                {t("property.bedrooms")}
              </Label>
              <Select
                value={localFilters.bedrooms?.toString() || ""}
                onValueChange={(value) =>
                  setLocalFilters({ ...localFilters, bedrooms: value ? Number(value) : undefined })
                }
              >
                <SelectTrigger className="border-gold/20">
                  <SelectValue
                    placeholder={
                      locale === "vi" ? "Chọn số phòng ngủ" : locale === "ja" ? "寝室数を選択" : "Select bedrooms"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {BEDROOM_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value.toString()}>
                      {t(option.labelKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="bathrooms" className="text-xs text-muted-foreground">
                {t("property.bathrooms")}
              </Label>
              <Select
                value={localFilters.bathrooms?.toString() || ""}
                onValueChange={(value) =>
                  setLocalFilters({ ...localFilters, bathrooms: value ? Number(value) : undefined })
                }
              >
                <SelectTrigger className="border-gold/20">
                  <SelectValue
                    placeholder={
                      locale === "vi"
                        ? "Chọn số phòng tắm"
                        : locale === "ja"
                          ? "バスルーム数を選択"
                          : "Select bathrooms"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {BATHROOM_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value.toString()}>
                      {t(option.labelKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button onClick={handleApply} className="flex-1 bg-navy hover:bg-navy/90">
            {t("common.apply")}
          </Button>
          <Button onClick={handleReset} variant="outline" className="flex-1 border-navy text-navy bg-transparent">
            {t("common.reset")}
          </Button>
        </div>
      </div>
    </Card>
  )
}

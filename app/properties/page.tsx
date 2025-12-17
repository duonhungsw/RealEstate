"use client"

import { useState } from "react"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { useProperties } from "@/hooks/use-properties"
import { PropertyCard } from "@/components/property-card"
import { PropertyFilters } from "@/components/property-filters"
import { Pagination } from "@/components/pagination"
import type { PropertyFilters as PropertyFiltersType } from "@/types/property"
import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export default function PropertiesPage() {
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)
  const [filters, setFilters] = useState<PropertyFiltersType>({ page: 1, limit: 9 })
  const { data, loading } = useProperties(filters)

  const handleFilterChange = (newFilters: PropertyFiltersType) => {
    setFilters({ ...newFilters, page: 1, limit: 9 })
  }

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-navy md:text-4xl">
          {locale === "vi" && "Danh sách bất động sản"}
          {locale === "en" && "Property Listings"}
          {locale === "ja" && "物件一覧"}
        </h1>
        <p className="text-muted-foreground">
          {locale === "vi" && "Tìm căn nhà hoàn hảo cho bạn"}
          {locale === "en" && "Find your perfect home"}
          {locale === "ja" && "あなたにぴったりの家を見つける"}
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Desktop Filters */}
        <aside className="hidden lg:block lg:w-80">
          <div className="sticky top-20">
            <PropertyFilters filters={filters} onFilterChange={handleFilterChange} />
          </div>
        </aside>

        {/* Mobile Filter Button */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="w-full gap-2 border-navy bg-transparent">
                <SlidersHorizontal className="h-4 w-4" />
                {t("filter.title")}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-md">
              <SheetHeader>
                <SheetTitle>{t("filter.title")}</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <PropertyFilters filters={filters} onFilterChange={handleFilterChange} />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Property List */}
        <main className="flex-1">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-navy border-t-transparent" />
                <p className="text-muted-foreground">{t("common.loading")}</p>
              </div>
            </div>
          ) : data?.properties.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed py-20 text-center">
              <p className="mb-2 text-lg font-semibold text-navy">{t("common.noResults")}</p>
              <p className="text-muted-foreground">
                {locale === "vi" && "Thử thay đổi bộ lọc của bạn"}
                {locale === "en" && "Try adjusting your filters"}
                {locale === "ja" && "フィルターを調整してみてください"}
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {locale === "vi" && `Tìm thấy ${data?.total || 0} bất động sản`}
                  {locale === "en" && `Found ${data?.total || 0} properties`}
                  {locale === "ja" && `${data?.total || 0}件の物件が見つかりました`}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {data?.properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>

              {data && data.totalPages > 1 && (
                <div className="mt-8">
                  <Pagination currentPage={data.page} totalPages={data.totalPages} onPageChange={handlePageChange} />
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

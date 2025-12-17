"use client"

import Link from "next/link"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { useProperties } from "@/hooks/use-properties"
import { PropertyCard } from "@/components/property-card"
import { Button } from "@/components/ui/button"
import { ROUTES } from "@/constants/routes"
import { ArrowRight, Search, HomeIcon, TrendingUp, Shield } from "lucide-react"

export default function HomePage() {
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)
  const { data, loading } = useProperties({ limit: 3 })

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-navy to-navy/90 px-4 py-20">
        <div className="absolute inset-0 bg-[url('/luxury-real-estate-city-skyline.jpg')] bg-cover bg-center opacity-10" />

        <div className="container relative z-10 mx-auto text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            {t("home.hero.title")}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-white/90 md:text-xl">
            {t("home.hero.subtitle")}
          </p>
          <Button asChild size="lg" className="gap-2 bg-secondary text-navy hover:bg-secondary/90">
            <Link href={ROUTES.PROPERTIES}>
              {t("home.hero.cta")}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy/10">
                <Search className="h-8 w-8 text-navy" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-navy">
                {locale === "vi" && "Tìm kiếm dễ dàng"}
                {locale === "en" && "Easy Search"}
                {locale === "ja" && "簡単検索"}
              </h3>
              <p className="text-balance text-muted-foreground">
                {locale === "vi" && "Bộ lọc thông minh giúp bạn tìm căn nhà phù hợp nhanh chóng"}
                {locale === "en" && "Smart filters help you find the perfect property quickly"}
                {locale === "ja" && "スマートフィルターで理想の物件をすぐに見つける"}
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
                <TrendingUp className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-navy">
                {locale === "vi" && "Giá cả minh bạch"}
                {locale === "en" && "Transparent Pricing"}
                {locale === "ja" && "透明な価格設定"}
              </h3>
              <p className="text-balance text-muted-foreground">
                {locale === "vi" && "Thông tin giá cả rõ ràng, không phí ẩn"}
                {locale === "en" && "Clear pricing information with no hidden fees"}
                {locale === "ja" && "隠れた費用なしの明確な価格情報"}
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy/10">
                <Shield className="h-8 w-8 text-navy" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-navy">
                {locale === "vi" && "An toàn & Tin cậy"}
                {locale === "en" && "Safe & Trusted"}
                {locale === "ja" && "安全で信頼できる"}
              </h3>
              <p className="text-balance text-muted-foreground">
                {locale === "vi" && "Tất cả bất động sản được xác minh kỹ lưỡng"}
                {locale === "en" && "All properties are thoroughly verified"}
                {locale === "ja" && "すべての物件を徹底的に検証"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="mb-2 text-3xl font-bold text-navy">{t("home.featured")}</h2>
              <p className="text-muted-foreground">
                {locale === "vi" && "Khám phá các bất động sản cao cấp được lựa chọn đặc biệt"}
                {locale === "en" && "Discover our hand-picked premium properties"}
                {locale === "ja" && "厳選されたプレミアム物件を探す"}
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="hidden gap-2 border-navy text-navy hover:bg-navy hover:text-white md:flex bg-transparent"
            >
              <Link href={ROUTES.PROPERTIES}>
                {locale === "vi" && "Xem tất cả"}
                {locale === "en" && "View All"}
                {locale === "ja" && "すべて表示"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-navy border-t-transparent" />
                <p className="text-muted-foreground">{t("common.loading")}</p>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data?.properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          <div className="mt-8 flex justify-center md:hidden">
            <Button
              asChild
              variant="outline"
              className="gap-2 border-navy text-navy hover:bg-navy hover:text-white bg-transparent"
            >
              <Link href={ROUTES.PROPERTIES}>
                {locale === "vi" && "Xem tất cả"}
                {locale === "en" && "View All"}
                {locale === "ja" && "すべて表示"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <HomeIcon className="mx-auto mb-6 h-16 w-16 text-secondary" />
          <h2 className="mb-4 text-3xl font-bold">
            {locale === "vi" && "Sẵn sàng tìm căn nhà của bạn?"}
            {locale === "en" && "Ready to find your home?"}
            {locale === "ja" && "理想の家を見つける準備はできましたか？"}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-white/90">
            {locale === "vi" && "Hãy để chúng tôi giúp bạn tìm kiếm bất động sản hoàn hảo phù hợp với nhu cầu của bạn"}
            {locale === "en" && "Let us help you find the perfect property that matches your needs"}
            {locale === "ja" && "あなたのニーズに合った完璧な物件探しをお手伝いします"}
          </p>
          <Button asChild size="lg" className="gap-2 bg-secondary text-navy hover:bg-secondary/90">
            <Link href={ROUTES.PROPERTIES}>
              <Search className="h-5 w-5" />
              {locale === "vi" && "Bắt đầu tìm kiếm"}
              {locale === "en" && "Start Searching"}
              {locale === "ja" && "検索を開始"}
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

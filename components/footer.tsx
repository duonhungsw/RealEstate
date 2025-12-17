"use client"

import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { Building2, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)

  return (
    <footer className="border-t bg-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Building2 className="h-6 w-6 text-secondary" />
              <span className="text-xl font-bold">Premium Estate</span>
            </div>
            <p className="text-sm text-gray-300">
              {locale === "vi" && "Nền tảng bất động sản hàng đầu Việt Nam"}
              {locale === "en" && "Vietnam's leading real estate platform"}
              {locale === "ja" && "ベトナムをリードする不動産プラットフォーム"}
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-secondary">{t("contact.title")}</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+84 123 456 789</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@premiuestate.vn</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>
                  {locale === "vi" && "TP. Hồ Chí Minh, Việt Nam"}
                  {locale === "en" && "Ho Chi Minh City, Vietnam"}
                  {locale === "ja" && "ホーチミン市、ベトナム"}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-secondary">
              {locale === "vi" && "Theo dõi chúng tôi"}
              {locale === "en" && "Follow Us"}
              {locale === "ja" && "フォローする"}
            </h3>
            <p className="text-sm text-gray-300">© 2025 Premium Estate. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

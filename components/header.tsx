"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { LocaleSwitcher } from "@/components/locale-switcher"
import { Button } from "@/components/ui/button"
import { ROUTES } from "@/constants/routes"
import { Building2, LogOut } from "lucide-react"

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, logout } = useAuth()
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)

  const handleLogout = async () => {
    await logout()
    router.push(ROUTES.LOGIN)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href={ROUTES.HOME} className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary">Premium Estate</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href={ROUTES.HOME}
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === ROUTES.HOME ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {t("nav.home")}
          </Link>
          <Link
            href={ROUTES.PROPERTIES}
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === ROUTES.PROPERTIES ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {t("nav.properties")}
          </Link>

          <div className="flex items-center gap-2">
            <LocaleSwitcher />

            {isAuthenticated ? (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">{t("nav.logout")}</span>
              </Button>
            ) : (
              <Button asChild variant="default" size="sm">
                <Link href={ROUTES.LOGIN}>{t("nav.login")}</Link>
              </Button>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}

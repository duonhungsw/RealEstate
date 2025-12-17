"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { ROUTES } from "@/constants/routes"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Building2, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)
  const { login, loading, error } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await login({ email, password })
    if (success) {
      router.push(ROUTES.HOME)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-navy/5 to-gold/5 px-4 py-12">
      <Card className="w-full max-w-md border-gold/20 shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy">
            <Building2 className="h-8 w-8 text-gold" />
          </div>
          <CardTitle className="text-2xl font-bold text-navy">{t("auth.login")}</CardTitle>
          <CardDescription>
            {locale === "vi" && "Đăng nhập để quản lý bất động sản của bạn"}
            {locale === "en" && "Sign in to manage your properties"}
            {locale === "ja" && "物件管理にログイン"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{t("auth.loginError")}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">{t("auth.email")}</Label>
              <Input
                id="email"
                type="email"
                placeholder={
                  locale === "vi" ? "email@example.com" : locale === "ja" ? "メール@example.com" : "email@example.com"
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="border-gold/20 focus-visible:ring-gold"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("auth.password")}</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                className="border-gold/20 focus-visible:ring-gold"
              />
            </div>

            <Button type="submit" className="w-full bg-navy text-white hover:bg-navy/90" disabled={loading}>
              {loading ? t("common.loading") : t("auth.loginButton")}
            </Button>

            <div className="rounded-lg bg-muted p-4 text-sm">
              <p className="mb-2 font-medium text-navy">
                {locale === "vi" && "Demo Credentials:"}
                {locale === "en" && "Demo Credentials:"}
                {locale === "ja" && "デモ認証情報:"}
              </p>
              <p className="text-muted-foreground">
                Email: <span className="font-mono">demo@example.com</span>
              </p>
              <p className="text-muted-foreground">
                Password: <span className="font-mono">password</span>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import type React from "react"
import { useState } from "react"
import { useLocaleStore } from "@/store/locale-store"
import { useTranslations } from "@/lib/i18n"
import { useContact } from "@/hooks/use-contact"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, AlertCircle } from "lucide-react"

interface ContactModalProps {
  propertyId?: string
  propertyName?: string
  children: React.ReactNode
}

export function ContactModal({ propertyId, propertyName, children }: ContactModalProps) {
  const { locale } = useLocaleStore()
  const { t } = useTranslations(locale)
  const { loading, error, success, sendContact, reset } = useContact()

  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: propertyName
      ? `${locale === "vi" ? "Tôi quan tâm đến" : locale === "ja" ? "に興味があります" : "I am interested in"} ${propertyName}`
      : "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await sendContact({
      ...formData,
      propertyId,
    })

    if (result) {
      setTimeout(() => {
        setIsOpen(false)
        setFormData({ name: "", email: "", phone: "", message: "" })
        reset()
      }, 2000)
    }
  }

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) {
      reset()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-navy">{t("contact.title")}</DialogTitle>
          <DialogDescription>
            {locale === "vi" && "Điền thông tin của bạn và chúng tôi sẽ liên hệ lại sớm"}
            {locale === "en" && "Fill in your information and we'll get back to you soon"}
            {locale === "ja" && "情報を入力してください。すぐにご連絡いたします"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {success && (
            <Alert className="border-green-500 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-600">{t("contact.success")}</AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{t("contact.error")}</AlertDescription>
            </Alert>
          )}

          <div>
            <Label htmlFor="name">{t("contact.name")}</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              disabled={loading || success}
              className="border-gold/20"
            />
          </div>

          <div>
            <Label htmlFor="email">{t("contact.email")}</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              disabled={loading || success}
              className="border-gold/20"
            />
          </div>

          <div>
            <Label htmlFor="phone">{t("contact.phone")}</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              disabled={loading || success}
              className="border-gold/20"
            />
          </div>

          <div>
            <Label htmlFor="message">{t("contact.message")}</Label>
            <Textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              disabled={loading || success}
              className="border-gold/20"
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" className="flex-1 bg-navy hover:bg-navy/90" disabled={loading || success}>
              {loading ? t("common.loading") : t("common.submit")}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={loading}
              className="flex-1 border-navy text-navy bg-transparent"
            >
              {t("common.cancel")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

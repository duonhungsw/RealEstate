"use client"

import { useState } from "react"
import { contactService } from "@/services"
import type { ContactFormData } from "@/types/contact"

export function useContact() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const sendContact = async (data: ContactFormData) => {
    try {
      setLoading(true)
      setError(null)
      setSuccess(false)
      await contactService.sendContactForm(data)
      setSuccess(true)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message")
      return false
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setError(null)
    setSuccess(false)
  }

  return { loading, error, success, sendContact, reset }
}

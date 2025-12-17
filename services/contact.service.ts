import type { ContactFormData } from "@/types/contact"
import { fetchApi } from "@/utils/api"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api"

export const contactService = {
  async sendContactForm(data: ContactFormData): Promise<void> {
    return fetchApi(`${API_BASE}/contact`, {
      method: "POST",
      body: JSON.stringify(data),
    })
  },
}

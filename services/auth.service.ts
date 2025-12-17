import type { LoginCredentials, LoginResponse } from "@/types/auth"
import { fetchApi } from "@/utils/api"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api"

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    return fetchApi<LoginResponse>(`${API_BASE}/auth/login`, {
      method: "POST",
      body: JSON.stringify(credentials),
    })
  },

  async logout(): Promise<void> {
    return fetchApi(`${API_BASE}/auth/logout`, {
      method: "POST",
    })
  },
}

"use client"

import { useState } from "react"
import { useAuthStore } from "@/store/auth-store"
import { authService } from "@/services"
import type { LoginCredentials } from "@/types/auth"

export function useAuth() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { setAuth, clearAuth, isAuthenticated, user } = useAuthStore()

  const login = async (credentials: LoginCredentials) => {
    try {
      setLoading(true)
      setError(null)
      const response = await authService.login(credentials)
      setAuth(response.user, response.token)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (err) {
      console.error("Logout error:", err)
    } finally {
      clearAuth()
    }
  }

  return {
    user,
    loading,
    error,
    login,
    logout,
    isAuthenticated: isAuthenticated(),
  }
}

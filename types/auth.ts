export interface User {
  id: string
  email: string
  name: string
  phone?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
}

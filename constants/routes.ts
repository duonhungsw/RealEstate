export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  PROPERTIES: "/properties",
  PROPERTY_DETAIL: (id: string) => `/properties/${id}`,
} as const

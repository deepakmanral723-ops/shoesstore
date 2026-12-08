const configuredUrl = import.meta.env.VITE_API_URL?.trim()

export const API_BASE_URL = configuredUrl
  ? configuredUrl.replace(/\/$/, "")
  : "https://shoesstore-d9f9.onrender.com"

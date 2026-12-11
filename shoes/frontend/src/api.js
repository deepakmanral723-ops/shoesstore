const configuredUrl = import.meta.env.VITE_API_URL?.trim()
const defaultUrl = import.meta.env.DEV
  ? "http://localhost:9000"
  : "https://shoesstore-d9f9.onrender.com"

export const API_BASE_URL = configuredUrl
  ? configuredUrl.replace(/\/$/, "")
  : defaultUrl

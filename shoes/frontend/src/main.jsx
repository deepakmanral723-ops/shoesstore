import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { API_BASE_URL } from './api.js'

const apiOrigins = new Set([
  "http://localhost:9000",
  "https://shoesstore-d9f9.onrender.com"
])
const nativeFetch = window.fetch.bind(window)

window.fetch = (input, init) => {
  if (typeof input === "string") {
    const requestUrl = new URL(input, window.location.origin)
    if (apiOrigins.has(requestUrl.origin)) {
      input = `${API_BASE_URL}${requestUrl.pathname}${requestUrl.search}${requestUrl.hash}`
    }
  }
  return nativeFetch(input, init)
}



createRoot(document.getElementById('root')).render(
  <BrowserRouter>

    <StrictMode>
      <App />
    </StrictMode>

  </BrowserRouter>
)

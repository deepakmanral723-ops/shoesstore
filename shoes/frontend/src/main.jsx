import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { API_BASE_URL } from './api.js'

const localApiOrigin = "http://localhost:9000"
const nativeFetch = window.fetch.bind(window)

window.fetch = (input, init) => {
  if (typeof input === "string" && input.startsWith(localApiOrigin)) {
    input = `${API_BASE_URL}${input.slice(localApiOrigin.length)}`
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

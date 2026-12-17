// Google Analytics 4. El ID de medición va en VITE_GA_ID (archivo .env.local o
// variable del hosting). Sin ID no se carga nada y track() no hace nada.
const GA_ID = import.meta.env.VITE_GA_ID

export function initAnalytics() {
  if (!GA_ID || typeof window === 'undefined' || window.gtag) return
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

export function track(event, params = {}) {
  if (!GA_ID || typeof window.gtag !== 'function') return
  window.gtag('event', event, { transport_type: 'beacon', ...params })
}

// Clic en cualquier botón que lleva a WhatsApp (pedido o catálogo).
// location: dónde está el botón. product: nombre(s) del producto, si aplica.
export function trackOrderClick(location, { product, value } = {}) {
  track('whatsapp_order_click', {
    location,
    ...(product ? { product_name: product } : {}),
    ...(value != null ? { value, currency: 'COP' } : {}),
  })
}

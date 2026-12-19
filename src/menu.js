export const HOURS = [
  { days: 'Lunes a viernes', time: '6:00 PM a 2:00 AM' },
  { days: 'Sábados y domingos', time: 'hasta las 4:00 AM' },
]

// Los pedidos se hacen SOLO desde el catálogo de WhatsApp. La web muestra la carta
// y lleva al catálogo; ya no arma carritos ni escribe el pedido.
export const CATALOG_URL = 'https://wa.me/c/573117563277'
export const PRODUCT_COUNT = 191

// Datos que el cliente envía por el chat después de pedir en el catálogo
export const DELIVERY_TEMPLATE = 'Dirección:\nTeléfono:\nPago: efectivo o transferencia'

// Lo que ofrecemos. La web NO muestra productos ni precios: todo está en el catálogo.
export const CATEGORIES = [
  { id: 'hamburguesas', label: 'Hamburguesas', text: 'Jugosas, bien servidas y hechas al momento.', model: 'burger' },
  { id: 'perros', label: 'Perros', text: 'Cargados de queso y salsas, como deben ser.', model: 'perro' },
  { id: 'salchipapas', label: 'Salchipapas', text: 'Para uno, para compartir o para toda la familia.', model: 'picada' },
  { id: 'patacones', label: 'Patacones', text: 'Crocantes por fuera y bien acompañados.' },
]

export const money = (n) => '$' + n.toLocaleString('es-CO').replace(/,/g, '.')

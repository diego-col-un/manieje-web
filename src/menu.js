// Menú oficial enviado por Domi Manieje (diciembre 2026)
export const HOURS = [
  { days: 'Lunes a viernes', time: '6:00 PM a 2:00 AM' },
  { days: 'Sábados y domingos', time: 'hasta las 4:00 AM' },
]

export const CATALOG_URL = 'https://wa.me/c/573117563277'

export const CATEGORIES = [
  {
    id: 'hamburguesas', label: 'Hamburguesas', prefix: 'Hamburguesa', model: 'burger',
    items: [
      ['Sencilla', 14500], ['2 Quesos', 16500], ['Artesanal', 19000],
      ['Doble Carne Sencilla', 19000], ['Doble Carne Artesanal', 23000],
      ['Carro Tanque Sencilla', 22500], ['Carro Tanque Artesanal', 25000],
    ],
  },
  {
    id: 'perros', label: 'Perros', prefix: 'Perro', model: 'perro',
    items: [['Sencillo', 12000], ['Americano', 14500], ['Suizo', 18000], ['Tanque Doble', 19000], ['Tanque Suizo', 26000]],
  },
  {
    id: 'arepas', label: 'Arepas', prefix: 'Arepa',
    items: [['Sencilla', 12000], ['Artesanal', 16000], ['Tanque', 21000], ['Manizales', 22500]],
  },
  {
    id: 'salchipapas', label: 'Papas y salchipapas', model: 'picada',
    items: [
      ['Papas Fritas', 10000], ['Salchipapa', 19000], ['Salchipapa x2', 24000],
      ['Salchipapa Pollo x2', 38000], ['Salchipapa Costilla o Alitas', 56000],
      ['Salchipapa Mixta', 70000], ['Salchipatanque', 100000], ['Salchi Ruiz', 200000],
      ['Alitas BBQ', 22000], ['Costillas BBQ', 24000],
    ],
  },
  {
    id: 'bebidas', label: 'Bebidas',
    items: [
      ['Jugo en agua', 11000], ['Jugo en leche', 14000], ['Hit personal', 5500],
      ['Coca‑Cola 400 ml', 5500], ['Coca‑Cola 1.5 L', 10000],
    ],
  },
]

export const money = (n) => '$' + n.toLocaleString('es-CO').replace(/,/g, '.')

// Nombre completo que va en el mensaje de WhatsApp (ej. "Hamburguesa Artesanal")
export const toItem = (cat, [name, price]) => ({
  key: `${cat.id}|${name}`,
  name: cat.prefix ? `${cat.prefix} ${name}` : name,
  price,
})

export const fromPrice = (cat) => Math.min(...cat.items.map(([, p]) => p))

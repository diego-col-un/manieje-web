// Tarifas de domicilio según cercanía a la sede La Estrella (valores de referencia:
// el valor final se confirma por WhatsApp con la dirección y el barrio).
export const DELIVERY_RATES = [
  { zone: 'Barrios cercanos a La Estrella', city: 'Manizales', fee: 7000 },
  { zone: 'Barrios más alejados', city: 'Manizales', fee: 8000 },
  { zone: 'La Enea y Villa María', city: 'Manizales y Villa María', fee: 10000 },
]
// Tiempo de entrega habitual, confirmado por el negocio
export const DELIVERY_TIME = '45 a 55 min'
export const DELIVERY_FROM = Math.min(...DELIVERY_RATES.map((r) => r.fee))

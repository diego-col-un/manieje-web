// Horario de atención: única fuente para el texto de horarios y el estado "abierto ahora".
// Cada turno empieza el día indicado (0 = domingo) y cierra después de medianoche:
// close 26 = 2:00 AM del día siguiente, 28 = 4:00 AM.
// shortcut: la hora de apertura de sábado y domingo (6:00 PM) se asumió igual a la de entre semana; confirmarla con el negocio.
const WEEKDAY = { open: 18, close: 26 }
const WEEKEND = { open: 18, close: 28 }
export const SCHEDULE = [WEEKEND, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKEND]

// Colombia no tiene horario de verano: UTC-5 todo el año
const BOGOTA_OFFSET_H = -5

export const formatHour = (h) => {
  const h24 = h % 24
  return `${h24 % 12 || 12}:00 ${h24 < 12 ? 'AM' : 'PM'}`
}

// Versión corta para la pastilla del hero
export const HOURS_SHORT = `Hasta las ${formatHour(WEEKDAY.close)} · fines de semana hasta las ${formatHour(WEEKEND.close)}`

export const HOURS = [
  { days: 'Lunes a viernes', time: `${formatHour(WEEKDAY.open)} a ${formatHour(WEEKDAY.close)}` },
  { days: 'Sábados y domingos', time: `hasta las ${formatHour(WEEKEND.close)}` },
]

// Estado en la hora de Manizales: { open: true, until } o { open: false, opensAt }
export function getStatus(now = new Date()) {
  const local = new Date(now.getTime() + BOGOTA_OFFSET_H * 3600_000)
  const day = local.getUTCDay()
  const h = local.getUTCHours() + local.getUTCMinutes() / 60

  const yesterday = SCHEDULE[(day + 6) % 7]
  if (h + 24 < yesterday.close) return { open: true, until: formatHour(yesterday.close) }

  const today = SCHEDULE[day]
  if (h >= today.open && h < today.close) return { open: true, until: formatHour(today.close) }

  // Cerrado: siempre es antes de la apertura de hoy, porque los turnos cierran de madrugada
  return { open: false, opensAt: formatHour(today.open) }
}

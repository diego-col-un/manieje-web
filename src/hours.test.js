import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getStatus, formatHour, HOURS, HOURS_SHORT } from './hours.js'

// Hora de Manizales (UTC-5) expresada en UTC
const bogota = (iso) => new Date(`${iso}-05:00`)

test('formatea horas en 12 h', () => {
  assert.equal(formatHour(18), '6:00 PM')
  assert.equal(formatHour(26), '2:00 AM')
  assert.equal(formatHour(24), '12:00 AM')
  assert.equal(formatHour(12), '12:00 PM')
})

test('el texto de horarios sale del mismo horario', () => {
  assert.deepEqual(HOURS.map((h) => h.time), ['6:00 PM a 2:00 AM', '6:00 PM a 4:00 AM'])
  assert.equal(HOURS_SHORT, 'Hasta las 2:00 AM · viernes y sábado hasta las 4:00 AM')
})

test('martes por la tarde: cerrado, abre a las 6:00 PM', () => {
  assert.deepEqual(getStatus(bogota('2026-12-22T15:00:00')), { open: false, opensAt: '6:00 PM' })
})

test('martes 6:00 PM en punto: abierto hasta las 2:00 AM', () => {
  assert.deepEqual(getStatus(bogota('2026-12-22T18:00:00')), { open: true, until: '2:00 AM' })
})

test('miércoles 1:30 AM (turno del martes): abierto', () => {
  assert.deepEqual(getStatus(bogota('2026-12-23T01:30:00')), { open: true, until: '2:00 AM' })
})

test('miércoles 2:00 AM: ya cerrado', () => {
  assert.equal(getStatus(bogota('2026-12-23T02:00:00')).open, false)
})

test('sábado 3:00 AM (turno del viernes): abierto hasta las 4:00 AM', () => {
  assert.deepEqual(getStatus(bogota('2026-12-26T03:00:00')), { open: true, until: '4:00 AM' })
})

test('domingo 3:30 AM (turno del sábado): abierto hasta las 4:00 AM', () => {
  assert.deepEqual(getStatus(bogota('2026-12-27T03:30:00')), { open: true, until: '4:00 AM' })
})

test('lunes 1:30 AM (turno del domingo): abierto hasta las 2:00 AM', () => {
  assert.deepEqual(getStatus(bogota('2026-12-28T01:30:00')), { open: true, until: '2:00 AM' })
})

test('lunes 3:00 AM (turno del domingo): cerrado', () => {
  assert.equal(getStatus(bogota('2026-12-28T03:00:00')).open, false)
})

test('viernes 3:00 AM (turno del jueves): cerrado', () => {
  assert.equal(getStatus(bogota('2026-12-25T03:00:00')).open, false)
})

test('sábado 9:00 PM: abierto hasta las 4:00 AM', () => {
  assert.deepEqual(getStatus(bogota('2026-12-26T21:00:00')), { open: true, until: '4:00 AM' })
})

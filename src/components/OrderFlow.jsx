import { useEffect, useRef, useState } from 'react'
import { X, WhatsappLogo, ShoppingBag, CheckCircle, Trash } from '@phosphor-icons/react'
import { trackOrderClick } from '../analytics.js'
import { useCart } from '../cart.jsx'
import { money } from '../menu.js'
import Stepper from './Stepper.jsx'
import PayCard from './PayCard.jsx'
import { PAY_APPS } from '../payment.js'
import { SEDES, WAIT_MINUTES } from '../sedes.js'
import { Moped, Storefront, Clock } from '@phosphor-icons/react'
import DeliveryRates from './DeliveryRates.jsx'

export const PHONE = '573117563277'
// El domicilio no se cobra en la web: el restaurante lo confirma por WhatsApp
// según el barrio y la dirección (cambia por zona).
const CITIES = ['Manizales', 'Villa María']
const KEY = 'manieje.customer.v1'
const PAYS = ['Transferencia', 'Efectivo']
const OPEN_SEDES = SEDES.filter((x) => x.available)

function loadCustomer() {
  const base = { name: '', address: '', barrio: '', city: CITIES[0], mode: 'domicilio', sede: OPEN_SEDES[0]?.id, pay: PAYS[0], cash: '', notes: '', remember: true }
  try { const saved = { ...base, ...JSON.parse(localStorage.getItem(KEY)) }; if (!PAYS.includes(saved.pay)) saved.pay = PAYS[0]; if (!CITIES.includes(saved.city)) saved.city = CITIES[0]; if (!OPEN_SEDES.some((x) => x.id === saved.sede)) saved.sede = OPEN_SEDES[0]?.id; return saved }
  catch { return base }
}

// Mensaje que llega al WhatsApp del restaurante, listo para tomar el pedido
function buildMessage(items, subtotal, c) {
  const pickup = c.mode === 'recoger'
  const sede = SEDES.find((x) => x.id === c.sede)
  const lines = items.map((x) => `• ${x.qty} x ${x.name}  ${money(x.qty * x.price)}`)
  return [
    'Hola Domi Manieje, quiero hacer este pedido:',
    '',
    ...lines,
    '',
    pickup ? `*Total: ${money(subtotal)}*` : `*Total productos: ${money(subtotal)}*`,
    pickup ? 'Entrega: Recoge en tienda' : 'Domicilio: por confirmar según mi barrio',
    '',
    `Nombre: ${c.name.trim()}`,
    pickup ? `Recoge en: sede ${sede?.name} (${sede?.address})` : `Dirección: ${c.address.trim()}, barrio ${c.barrio.trim()}, ${c.city}`,
    c.pay === 'Transferencia' ? `Pago: transferencia (${PAY_APPS}). Por favor envíenme los datos para transferir.` : `Pago: efectivo${pickup ? ' al recoger' : ''}${c.cash.trim() ? `, pago con ${c.cash.trim()}` : ''}`,
    c.notes.trim() ? `Notas: ${c.notes.trim()}` : null,
  ].filter((l) => typeof l === 'string').join('\n')
}

export default function OrderFlow() {
  const { items, count, subtotal, clear } = useCart()
  const [open, setOpen] = useState(false)
  const [c, setC] = useState(loadCustomer)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [bump, setBump] = useState(0)
  const sheetRef = useRef(null)
  const triggerRef = useRef(null)
  const prevCount = useRef(count)

  // Pequeño pulso en la barra cada vez que se agrega algo
  useEffect(() => {
    if (count > prevCount.current) setBump((b) => b + 1)
    prevCount.current = count
    if (count === 0) setSent(false)
  }, [count])

  useEffect(() => {
    if (c.remember) {
      try { localStorage.setItem(KEY, JSON.stringify({ name: c.name, address: c.address, city: c.city, mode: c.mode, sede: c.sede, pay: c.pay, remember: true })) } catch { /* sin almacenamiento */ }
    } else {
      try { localStorage.removeItem(KEY) } catch { /* sin almacenamiento */ }
    }
  }, [c])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    sheetRef.current?.querySelector('.sheet-close')?.focus()
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [open])

  useEffect(() => { if (open && count === 0) close() }, [count, open])

  function close() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setC((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const pickup = c.mode === 'recoger'
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(buildMessage(items, subtotal, c))}`

  const trackSend = (location) => trackOrderClick(location, { product: items.map((x) => x.name).join(', '), value: subtotal })

  function onSend(e) {
    const errs = {}
    if (!c.name.trim()) errs.name = 'Escribe tu nombre para saber a quién entregarle.'
    if (c.mode !== 'recoger' && c.address.trim().length < 6) errs.address = 'Escribe la dirección para que el domiciliario llegue.'
    if (c.mode !== 'recoger' && c.barrio.trim().length < 3) errs.barrio = 'Escribe tu barrio: con él te confirmamos el valor del domicilio.'
    if (Object.keys(errs).length) {
      e.preventDefault()
      setErrors(errs)
      sheetRef.current?.querySelector(`#f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    trackSend('carrito_enviar')
    setSent(true)
  }

  return (
    <>
      <div className={`order-bar ${count ? 'is-on' : ''}`} inert={!count || open}>
        <button ref={triggerRef} type="button" className="order-bar-btn" onClick={() => { setSent(false); setOpen(true) }}>
          <span className="order-count title-3" key={bump}><ShoppingBag size={20} weight="bold" aria-hidden="true" />{count}</span>
          <span className="order-label">
            <span className="title-3">Ver mi pedido</span>
            <span className="caption-5">{money(subtotal)} + domicilio</span>
          </span>
          <span className="order-go button-md">Continuar</span>
        </button>
      </div>

      <div className={`sheet-backdrop ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />
      <div ref={sheetRef} className={`sheet ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="sheet-title" inert={!open}>
        <div className="sheet-head">
          <h2 id="sheet-title" className="heading-5 m-0">Tu pedido</h2>
          <button type="button" className="sheet-close" onClick={close} aria-label="Cerrar pedido"><X size={20} weight="bold" aria-hidden="true" /></button>
        </div>

        <div className="sheet-body">
          {sent ? (
            <div className="sent">
              <CheckCircle size={48} weight="duotone" aria-hidden="true" />
              <h3 className="heading-5 m-0">Se abrió WhatsApp con tu pedido</h3>
              <p className="body-6 muted m-0">Solo falta darle enviar en el chat.</p>
              <div className="wait">
                <Clock size={28} weight="duotone" aria-hidden="true" />
                <div>
                  <p className="caption-1 muted m-0">Tiempo de espera</p>
                  <p className="heading-4 m-0">{WAIT_MINUTES} minutos</p>
                </div>
              </div>
              <p className="body-6 muted m-0">Pero tranquilo: preparamos todo desde cero con los mejores ingredientes, y la espera vale la pena. ¡Gracias por tu paciencia y por preferirnos!</p>
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                <a href={href} target="_blank" rel="noopener" className="btn-ghost button-sm" onClick={() => trackSend('carrito_reabrir')}><WhatsappLogo size={16} aria-hidden="true" /> Abrir de nuevo</a>
                <button type="button" className="btn-ghost button-sm" onClick={() => { clear(); close() }}>Empezar otro pedido</button>
              </div>
            </div>
          ) : (
            <>
              <ul className="list-unstyled m-0 sheet-items">
                {items.map((x) => (
                  <li key={x.key} className="sheet-item">
                    <div className="item-text">
                      <span className="title-3">{x.name}</span>
                      <span className="caption-2 muted">{money(x.price)} c/u</span>
                    </div>
                    <span className="title-3 item-price">{money(x.qty * x.price)}</span>
                    <Stepper item={x} compact />
                  </li>
                ))}
              </ul>

              <dl className="totals">
                <div className="total"><dt className="title-2">Total productos</dt><dd className="title-2">{money(subtotal)}</dd></div>
                <div><dt className="body-6 muted">{pickup ? 'Recoges en tienda' : 'Domicilio'}</dt><dd className="body-6 muted">{pickup ? 'Sin costo' : 'Según cercanía, se confirma por WhatsApp'}</dd></div>
              </dl>

              <form className="order-form" noValidate onSubmit={(e) => e.preventDefault()}>
                <div className="field">
                  <span className="caption-1" id="l-mode">¿Cómo lo quieres?</span>
                  <div className="seg" role="radiogroup" aria-labelledby="l-mode">
                    {[['domicilio', 'Domicilio', Moped], ['recoger', 'Recoger en tienda', Storefront]].map(([v, label, Icon]) => (
                      <label key={v} className={`seg-opt seg-icon button-sm ${c.mode === v ? 'is-on' : ''}`}>
                        <input type="radio" name="mode" value={v} checked={c.mode === v} onChange={set('mode')} className="visually-hidden" /><Icon size={16} weight="bold" aria-hidden="true" />{label}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-name" className="caption-1">Nombre</label>
                  <input id="f-name" type="text" autoComplete="name" enterKeyHint="next" value={c.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                  {errors.name && <p id="e-name" className="field-error caption-2">{errors.name}</p>}
                </div>
                {pickup ? (
                  <div className="field">
                    <span className="caption-1" id="l-sede">¿En cuál sede?</span>
                    <div className="sede-pick" role="radiogroup" aria-labelledby="l-sede">
                      {SEDES.map((x) => (
                        <label key={x.id} className={`sede-opt ${c.sede === x.id ? 'is-on' : ''} ${x.available ? '' : 'is-off'}`}>
                          <input type="radio" name="sede" value={x.id} checked={c.sede === x.id} onChange={set('sede')} disabled={!x.available} className="visually-hidden" />
                          <span className="title-3">{x.name}</span>
                          <span className="caption-2 muted">{x.address}</span>
                          {!x.available && <span className="badge-off caption-3">No disponible por el momento</span>}
                        </label>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                <div className="field">
                  <span className="caption-1" id="l-city">Ciudad</span>
                  <div className="seg" role="radiogroup" aria-labelledby="l-city">
                    {CITIES.map((city) => (
                      <label key={city} className={`seg-opt button-sm ${c.city === city ? 'is-on' : ''}`}>
                        <input type="radio" name="city" value={city} checked={c.city === city} onChange={set('city')} className="visually-hidden" />{city}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-barrio" className="caption-1">Barrio</label>
                  <input id="f-barrio" type="text" autoComplete="address-level3" enterKeyHint="next" placeholder="Ej. La Estrella, La Enea, Chipre" value={c.barrio} onChange={set('barrio')} aria-invalid={!!errors.barrio} aria-describedby={errors.barrio ? 'e-barrio' : 'h-barrio'} />
                  {errors.barrio ? <p id="e-barrio" className="field-error caption-2">{errors.barrio}</p> : <p id="h-barrio" className="caption-2 muted m-0">El domicilio cambia según la cercanía. Te confirmamos el valor por WhatsApp.</p>}
                  <DeliveryRates compact />
                </div>
                <div className="field">
                  <label htmlFor="f-address" className="caption-1">Dirección</label>
                  <input id="f-address" type="text" autoComplete="street-address" enterKeyHint="next" placeholder="Ej. Calle 48 # 23 10, apto 201" value={c.address} onChange={set('address')} aria-invalid={!!errors.address} aria-describedby={errors.address ? 'e-address' : undefined} />
                  {errors.address && <p id="e-address" className="field-error caption-2">{errors.address}</p>}
                </div>
                  </>
                )}
                <div className="field">
                  <span className="caption-1" id="l-pay">¿Cómo vas a pagar?</span>
                  <div className="seg" role="radiogroup" aria-labelledby="l-pay">
                    {PAYS.map((p) => (
                      <label key={p} className={`seg-opt button-sm ${c.pay === p ? 'is-on' : ''}`}>
                        <input type="radio" name="pay" value={p} checked={c.pay === p} onChange={set('pay')} className="visually-hidden" />{p}
                      </label>
                    ))}
                  </div>
                  {c.pay === 'Transferencia' ? (
                    <PayCard compact pickup={pickup} />
                  ) : (
                    <div className="field mt-2">
                      <label htmlFor="f-cash" className="caption-1">¿Con cuánto pagas? <span className="muted">(opcional, {pickup ? 'para tenerte el cambio listo' : 'para llevarte el cambio'})</span></label>
                      <input id="f-cash" type="text" inputMode="numeric" enterKeyHint="next" placeholder="Ej. $50.000" value={c.cash} onChange={set('cash')} />
                    </div>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="f-notes" className="caption-1">Notas para la cocina <span className="muted">(opcional)</span></label>
                  <textarea id="f-notes" rows={2} enterKeyHint="done" placeholder="Ej. sin cebolla, salsas aparte" value={c.notes} onChange={set('notes')} />
                </div>
                <label className="check caption-2">
                  <input type="checkbox" checked={c.remember} onChange={set('remember')} /> Recordar mis datos en este celular
                </label>
              </form>
            </>
          )}
        </div>

        {!sent && (
          <div className="sheet-foot">
            <a href={href} target="_blank" rel="noopener" className="btn-wa button-md" onClick={onSend}>
              <WhatsappLogo size={20} weight="bold" aria-hidden="true" /> Enviar por WhatsApp · {money(subtotal)}{pickup ? '' : ' + domicilio'}
            </a>
            <button type="button" className="link-btn caption-2" onClick={() => { clear(); close() }}><Trash size={14} aria-hidden="true" /> Vaciar pedido</button>
          </div>
        )}
      </div>
    </>
  )
}

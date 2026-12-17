import { Moped } from '@phosphor-icons/react'
import { DELIVERY_RATES } from '../delivery.js'
import { money } from '../menu.js'

// Tabla de tarifas de domicilio por cercanía. compact: versión corta para el pedido.
export default function DeliveryRates({ compact = false }) {
  return (
    <div className={`rates ${compact ? 'is-compact' : 'card-dm'}`}>
      {!compact && (
        <div className="rates-head">
          <div className="card-icon"><Moped size={32} weight="duotone" aria-hidden="true" /></div>
          <div>
            <h3 className="heading-6 m-0">Domicilio según cercanía</h3>
            <p className="body-6 muted m-0">El valor depende de qué tan lejos estés de nuestra sede La Estrella. Te lo confirmamos por WhatsApp con tu dirección.</p>
          </div>
        </div>
      )}
      <dl className="rates-list m-0">
        {DELIVERY_RATES.map((r) => (
          <div key={r.zone} className="rates-row">
            <dt className={compact ? 'caption-2' : 'body-5'}>{r.zone}{!compact && <span className="caption-2 muted d-block">{r.city}</span>}</dt>
            <dd className={`${compact ? 'caption-1' : 'title-3'} m-0`}>{money(r.fee)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

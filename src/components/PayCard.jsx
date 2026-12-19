import { Money, Bank } from '@phosphor-icons/react'
import { PAY_APPS, PAY_NOTE, PAY_NOTE_PICKUP } from '../payment.js'

// Métodos de pago. Sin número público: al pedir por WhatsApp el cliente elige
// efectivo o transferencia y el restaurante le responde con los datos.
export default function PayCard({ compact = false, pickup = false }) {
  if (compact) {
    return (
      <div className="pay-card is-compact">
        <div className="pay-main">
          <p className="body-5 m-0">Te respondemos por WhatsApp con los datos para transferir a {PAY_APPS}.</p>
          <p className="caption-2 muted m-0">{pickup ? PAY_NOTE_PICKUP : PAY_NOTE}</p>
        </div>
      </div>
    )
  }
  return (
    <div className="pay-card">
      <div className="pay-main">
        <div className="pay-methods">
          <div className="pay-method">
            <Money size={28} weight="duotone" aria-hidden="true" />
            <div>
              <p className="title-3 m-0">Efectivo</p>
              <p className="caption-2 muted m-0">Pagas al recibir. Dinos con cuánto pagas y te llevamos el cambio.</p>
            </div>
          </div>
          <div className="pay-method">
            <Bank size={28} weight="duotone" aria-hidden="true" />
            <div>
              <p className="title-3 m-0">Transferencia</p>
              <p className="caption-2 muted m-0">{PAY_APPS}. Después de pedir en el catálogo, dinos en el chat que pagas así y te enviamos los datos.</p>
            </div>
          </div>
        </div>
        <p className="caption-2 muted m-0">{PAY_NOTE}</p>
      </div>
    </div>
  )
}

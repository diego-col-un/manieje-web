import { useState } from 'react'
import { Lightning, Copy, Check } from '@phosphor-icons/react'
import { DELIVERY_TEMPLATE } from '../menu.js'
import { track } from '../analytics.js'

// "Para agilizar tu entrega": lo que el cliente escribe en el chat después de
// enviar su pedido desde el catálogo. El botón copia la plantilla para pegarla.
export default function FastDelivery() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DELIVERY_TEMPLATE)
      setCopied(true)
      track('copy_delivery_template')
      setTimeout(() => setCopied(false), 2000)
    } catch { /* sin permiso de portapapeles: el texto sigue visible para copiarlo a mano */ }
  }

  return (
    <div className="card-dm fast">
      <div className="rates-head">
        <div className="card-icon"><Lightning size={32} weight="duotone" aria-hidden="true" /></div>
        <div>
          <h3 className="heading-6 m-0">¡Para agilizar tu entrega!</h3>
          <p className="body-6 muted m-0">Después de enviar tu pedido desde el catálogo, escríbenos en el chat estos datos:</p>
        </div>
      </div>
      <dl className="fast-list m-0">
        <div className="rates-row"><dt className="body-5">Dirección</dt><dd className="caption-2 muted m-0">Con barrio y detalles para encontrarte</dd></div>
        <div className="rates-row"><dt className="body-5">Teléfono</dt><dd className="caption-2 muted m-0">Para que el domiciliario te llame</dd></div>
        <div className="rates-row"><dt className="body-5">Forma de pago</dt><dd className="caption-2 muted m-0">Si vas a cancelar en efectivo o transferencia 🫶🏻</dd></div>
      </dl>
      <button type="button" className="btn-ghost button-sm fast-copy" onClick={copy}>
        {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Copiado, pégalo en el chat' : 'Copiar plantilla'}</span>
      </button>
    </div>
  )
}

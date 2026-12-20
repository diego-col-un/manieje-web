import { useEffect, useState } from 'react'
import { getStatus } from '../hours.js'

// "Abierto ahora" o a qué hora abre, en la hora de Manizales. Se actualiza cada minuto.
export default function OpenStatus({ className = '' }) {
  const [status, setStatus] = useState(getStatus)

  useEffect(() => {
    const id = setInterval(() => setStatus(getStatus()), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <p className={`open-status ${status.open ? 'is-open' : 'is-closed'} ${className}`}>
      <span className="open-dot" aria-hidden="true" />
      {status.open
        ? <>Abierto ahora · hasta las {status.until}</>
        : <>Abrimos hoy a las {status.opensAt}. Puedes dejar tu pedido en el catálogo.</>}
    </p>
  )
}

import { useEffect, useState } from 'react'
import { X, Confetti, ArrowUpRight } from '@phosphor-icons/react'
import { FERIA_URL, FERIA_TITLE, FERIA_TEXT, FERIA_KEY } from '../feria.js'
import { track } from '../analytics.js'

function wasClosed() {
  try { return sessionStorage.getItem(FERIA_KEY) === '1' } catch { return false }
}

// Tarjeta flotante (no bloquea la página) que aparece al abrir la web.
// Se cierra con la X, con "Ahora no" o con Escape.
export default function FeriaCard() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (wasClosed()) return
    // Un respiro para que primero se vea el hero
    const t = setTimeout(() => { setOpen(true); track('feria_card_view') }, 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') close('escape') }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function close(how) {
    setOpen(false)
    try { sessionStorage.setItem(FERIA_KEY, '1') } catch { /* modo privado */ }
    track('feria_card_close', { how })
  }

  return (
    <aside className={`feria-card ${open ? 'is-open' : ''}`} aria-labelledby="feria-title" inert={!open}>
      <button type="button" className="feria-close" aria-label="Cerrar" onClick={() => close('x')}>
        <X size={18} weight="bold" aria-hidden="true" />
      </button>
      <div className="feria-icon"><Confetti size={28} weight="duotone" aria-hidden="true" /></div>
      <p className="caption-3 accent m-0">Enero en Manizales</p>
      <h2 id="feria-title" className="heading-6 m-0">{FERIA_TITLE}</h2>
      <p className="body-6 muted m-0">{FERIA_TEXT}</p>
      <div className="feria-actions">
        <a href={FERIA_URL} className="btn-brand button-sm" target="_blank" rel="noopener" onClick={() => { track('feria_card_click'); close('link') }}>
          Más información <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </a>
        <button type="button" className="btn-ghost button-sm" onClick={() => close('later')}>Ahora no</button>
      </div>
    </aside>
  )
}

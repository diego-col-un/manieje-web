import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { trackOrderClick } from '../analytics.js'

const LINKS = [
  { id: 'menu', label: 'Menú' },
  { id: 'pedir', label: 'Cómo pedir' },
  { id: 'sedes', label: 'Sedes' },
  { id: 'preguntas', label: 'Preguntas' },
]

export default function Nav({ orderUrl }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Marca en el menú la sección que se está viendo
  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="nav-float">
        <a href="#inicio" className="nav-logo" aria-label="Domi Manieje, inicio"><Logo size="sm" /></a>
        <nav aria-label="Principal" className="nav-links d-none d-md-flex">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={`title-4 ${active === l.id ? 'is-active' : ''}`} aria-current={active === l.id ? 'true' : undefined}>{l.label}</a>
          ))}
        </nav>
        <a href={orderUrl} className="btn-brand button-sm d-none d-md-inline-flex" target="_blank" rel="noopener" onClick={() => trackOrderClick('nav')}>Pedir ahora</a>
        <button type="button" className={`nav-toggle d-md-none ${open ? 'is-open' : ''}`} aria-expanded={open} aria-controls="menu-movil" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>
      <div id="menu-movil" className={`mobile-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Menú móvil">
          {LINKS.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} className="heading-4" style={{ transitionDelay: open ? `${Math.min(i * 60, 400)}ms` : '0ms' }} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l.label}</a>
          ))}
          <a href={orderUrl} className="btn-brand button-md" target="_blank" rel="noopener" onClick={() => trackOrderClick('nav_movil')} style={{ transitionDelay: open ? '240ms' : '0ms' }} tabIndex={open ? 0 : -1}>Pide en el catálogo</a>
        </nav>
      </div>
    </>
  )
}

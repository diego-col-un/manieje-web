import { useId, useRef, useState } from 'react'
import { InstagramLogo, WhatsappLogo, EnvelopeSimple, PaperPlaneTilt, CheckCircle, CaretDown } from '@phosphor-icons/react'
import Logo from './Logo.jsx'
import { trackOrderClick, track } from '../analytics.js'
import { DEV_NAME, DEV_EMAIL, FORMSPREE_ID } from '../credits.js'

const INSTAGRAM = 'https://www.instagram.com/comidas.rapidas.domi.manieje/'
const YEAR = new Date().getFullYear()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Formulario para pedirle a Diego una página web como esta
function WebRequestForm() {
  const [f, setF] = useState({ name: '', email: '', business: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const set = (k) => (e) => {
    setF((p) => ({ ...p, [k]: e.target.value }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!f.name.trim()) errs.name = 'Escribe tu nombre.'
    if (!EMAIL_RE.test(f.email.trim())) errs.email = 'Escribe un correo válido para responderte.'
    if (f.message.trim().length < 10) errs.message = 'Cuéntame un poco qué necesitas.'
    if (Object.keys(errs).length) {
      setErrors(errs)
      e.currentTarget.querySelector(`#w-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    track('web_request_submit')
    if (!FORMSPREE_ID) {
      const body = `Nombre: ${f.name}\nCorreo: ${f.email}\nNegocio: ${f.business || '-'}\n\n${f.message}`
      window.location.href = `mailto:${DEV_EMAIL}?subject=${encodeURIComponent('Solicitud de página web')}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...f, _subject: 'Solicitud de página web' }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setF({ name: '', email: '', business: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="web-form-done" role="status">
        <CheckCircle size={28} weight="fill" aria-hidden="true" />
        <p className="title-3 m-0">{FORMSPREE_ID ? '¡Recibido! Te respondo pronto a tu correo.' : 'Se abrió tu correo con la solicitud lista para enviar.'}</p>
        <button type="button" className="btn-ghost button-sm" onClick={() => setStatus('idle')}>Enviar otra</button>
      </div>
    )
  }

  return (
    <form className="web-form" onSubmit={onSubmit} noValidate>
      <div className="web-form-row">
        <div className="field">
          <label className="caption-1" htmlFor="w-name">Nombre</label>
          <input id="w-name" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'we-name' : undefined} />
          {errors.name && <p id="we-name" className="field-error caption-2">{errors.name}</p>}
        </div>
        <div className="field">
          <label className="caption-1" htmlFor="w-email">Correo</label>
          <input id="w-email" type="email" autoComplete="email" inputMode="email" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'we-email' : undefined} />
          {errors.email && <p id="we-email" className="field-error caption-2">{errors.email}</p>}
        </div>
      </div>
      <div className="field">
        <label className="caption-1" htmlFor="w-business">Negocio o proyecto <span className="muted">(opcional)</span></label>
        <input id="w-business" autoComplete="organization" value={f.business} onChange={set('business')} />
      </div>
      <div className="field">
        <label className="caption-1" htmlFor="w-message">¿Qué necesitas?</label>
        <textarea id="w-message" rows={3} value={f.message} onChange={set('message')} placeholder="Ej.: una página para mi restaurante con menú y pedidos por WhatsApp" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'we-message' : undefined} />
        {errors.message && <p id="we-message" className="field-error caption-2">{errors.message}</p>}
      </div>
      {status === 'error' && <p className="field-error caption-2" role="alert">No se pudo enviar. Escríbeme directo a <a href={`mailto:${DEV_EMAIL}`}>{DEV_EMAIL}</a>.</p>}
      <button type="submit" className="btn-brand button-md web-form-send" disabled={status === 'sending'}>
        <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" /> {status === 'sending' ? 'Enviando…' : 'Solicitar mi página'}
      </button>
    </form>
  )
}

// Tarjeta desplegable: cerrada muestra solo la invitación; al abrirla aparece el formulario
function DevRequest() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const panelRef = useRef(null)

  function toggle() {
    const next = !open
    setOpen(next)
    if (next) {
      track('web_request_open')
      // Lleva el foco al primer campo cuando el panel ya es interactivo
      requestAnimationFrame(() => panelRef.current?.querySelector('input')?.focus({ preventScroll: true }))
    }
  }

  return (
    <section className={`footer-dev ${open ? 'is-open' : ''}`} aria-labelledby="dev-title">
      <button type="button" className="dev-toggle" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
        <span className="dev-toggle-text">
          <span className="caption-3 footer-head">¿Quieres una página así?</span>
          <span id="dev-title" className="heading-6">Solicita tu página web</span>
          <span className="body-6 muted">Diseño y desarrollo sitios para negocios locales: menú, pedidos por WhatsApp y 3D.</span>
        </span>
        <span className="dev-caret" aria-hidden="true"><CaretDown size={20} weight="bold" /></span>
      </button>
      <div id={panelId} ref={panelRef} className="dev-panel" inert={!open}>
        <div className="dev-panel-inner">
          <WebRequestForm />
        </div>
      </div>
    </section>
  )
}

export default function Footer({ orderUrl }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#inicio" aria-label="Domi Manieje, volver al inicio"><Logo size="sm" /></a>
            <p className="body-6 muted m-0">Comidas rápidas a domicilio en Manizales y Villa María.</p>
          </div>

          <nav className="footer-col" aria-label="Contacto">
            <p className="caption-3 footer-head">Contacto</p>
            <a className="footer-link body-6" href={orderUrl} target="_blank" rel="noopener" onClick={() => trackOrderClick('footer_chat')}><WhatsappLogo size={18} aria-hidden="true" /> 311 756 3277</a>
            <a className="footer-link body-6" href={INSTAGRAM} target="_blank" rel="noopener"><InstagramLogo size={18} aria-hidden="true" /> @comidas.rapidas.domi.manieje</a>
          </nav>

          <DevRequest />
        </div>

        <div className="footer-bottom">
          <p className="caption-5 muted m-0">© {YEAR} Domi Manieje · #DomiManieje</p>
          <p className="caption-5 muted m-0">
            Hecho por <span className="footer-dev-name">{DEV_NAME}</span> ·{' '}
            <a className="footer-mail" href={`mailto:${DEV_EMAIL}`}><EnvelopeSimple size={14} aria-hidden="true" /> {DEV_EMAIL}</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

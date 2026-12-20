import { lazy, Suspense, useState } from 'react'
import {
  ForkKnife, WhatsappLogo, Moped, MapPin,
  Cube, Plus, Clock, Storefront,
} from '@phosphor-icons/react'
import CategoryGrid from './components/CategoryGrid.jsx'
import FastDelivery from './components/FastDelivery.jsx'
import PayCard from './components/PayCard.jsx'
import { PAY_APPS } from './payment.js'
import { SEDES } from './sedes.js'
import { CATALOG_URL, PRODUCT_COUNT, money } from './menu.js'
import { HOURS, HOURS_SHORT } from './hours.js'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Reveal from './components/Reveal.jsx'
import TaglineReveal from './components/TaglineReveal.jsx'
import { MODELS } from './models.js'
import { DELIVERY_FROM, DELIVERY_RATES, DELIVERY_TIME } from './delivery.js'
import DeliveryRates from './components/DeliveryRates.jsx'
import OpenStatus from './components/OpenStatus.jsx'
import FeriaCard from './components/FeriaCard.jsx'
import { track, trackOrderClick } from './analytics.js'

// three.js se carga aparte para que el texto aparezca primero
const ProductViewer = lazy(() => import('./components/ProductViewer.jsx'))

// Todos los botones de pedir llevan al catálogo de WhatsApp
const PHONE = '573117563277'
const CHAT_URL = `https://wa.me/${PHONE}`
const INSTAGRAM_URL = 'https://www.instagram.com/comidas.rapidas.domi.manieje'
// Un solo texto para la acción principal en toda la página
const ORDER_LABEL = 'Pide en el catálogo'

const STEPS = [
  { icon: Storefront, title: 'Abre el catálogo', text: `Entra a nuestro catálogo de WhatsApp: ${PRODUCT_COUNT} productos preparados desde cero, con fotos.` },
  { icon: ForkKnife, title: 'Agrega y envía tu pedido', text: 'Agrega al carrito lo que quieras y envíalo desde el mismo catálogo. Llega directo a nuestro chat.' },
  { icon: Moped, title: 'Escríbenos tus datos', text: `Mándanos dirección, teléfono y si pagas en efectivo o transferencia. Te lo llevamos caliente en ${DELIVERY_TIME}; el domicilio cuesta desde ${money(DELIVERY_FROM)} según la cercanía.` },
]

const FAQ = [
  { q: '¿Hasta dónde llevan domicilios?', a: <>Llevamos a Manizales y Villa María. Si no sabes si llegamos a tu barrio, pregúntanos por WhatsApp antes de pedir.</> },
  { q: '¿Cómo hago mi pedido?', a: <>Desde nuestro <a href={CATALOG_URL} target="_blank" rel="noopener" onClick={() => trackOrderClick('catalogo_preguntas_pedido')}>catálogo de WhatsApp</a>: agregas los productos al carrito y lo envías. Luego nos escribes en el chat tu dirección, tu teléfono y si pagas en efectivo o transferencia. Nuestro único número es el 311 756 3277, así que desconfía de cualquier otro.</> },
  { q: '¿Cuánto cuesta el domicilio?', a: <>Cambia según la cercanía: {DELIVERY_RATES.map((r) => `${money(r.fee)} en ${r.zone.toLowerCase()}`).join(', ')}. Cuando nos envías tu dirección te confirmamos el valor exacto por WhatsApp.</> },
  { q: '¿Cómo puedo pagar?', a: <>En efectivo al recibir o por transferencia a {PAY_APPS}. Después de enviar tu pedido desde el catálogo, dinos en el chat cómo vas a pagar; si es transferencia, te respondemos con los datos. Hazla antes de que llegue el domiciliario: así agilizamos la entrega y verificamos que sea exacta y segura.</> },
  { q: '¿Cuál es el horario de atención?', a: <>{HOURS.map((h) => `${h.days}: ${h.time}`).join('. ')}.</> },
  { q: '¿Puedo recoger mi pedido en una sede?', a: <>Sí. Envía tu pedido desde el catálogo y escríbenos en el chat que pasas a recogerlo; así no pagas domicilio. Por ahora puedes recoger en la sede La Estrella (Carrera 25 #61-24); la de Chipre no está disponible por el momento.</> },
  { q: '¿Dónde veo las promociones?', a: <>Las publicamos en nuestro Instagram: <a href={INSTAGRAM_URL} target="_blank" rel="noopener">instagram.com/comidas.rapidas.domi.manieje</a></> },
  { q: '¿Dónde veo todos los productos?', a: <>En nuestro <a href={CATALOG_URL} target="_blank" rel="noopener" onClick={() => trackOrderClick('catalogo_preguntas')}>catálogo de WhatsApp</a> están nuestros {PRODUCT_COUNT} productos con fotos, y desde ahí mismo haces tu pedido.</> },
]

export default function App() {
  const [model, setModel] = useState('burger')

  const view3d = (m) => {
    setModel(m)
    track('model_switch', { model: m, location: 'menu' })
    document.getElementById('inicio')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      <a href="#contenido" className="skip-link button-sm">Saltar al contenido</a>
      <Nav orderUrl={CATALOG_URL} />

      <main id="contenido">
        <section id="inicio" className="hero has-fx">
          <div className="fx-bg" aria-hidden="true">
            <div className="fx-pattern" />
            <div className="fx-glow" />
            <div className="fx-sparks">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div>
          </div>
          <div className="container">
            <div className="row align-items-center gx-4 gy-5">
              <div className="col-lg-6">
                <Reveal className="hero-copy">
                  <p className="badge-pill caption-1">{HOURS_SHORT}</p>
                  <h1 className="heading-1 hero-title">Manizales ya se durmió.<br />Nosotros, no.</h1>
                  <p className="body-3 hero-sub">Hamburguesas, perros, salchipapas y patacones preparados desde cero ❤️‍🔥 a domicilio en Manizales y Villa María. Todo está en nuestro catálogo de WhatsApp.</p>
                  <div className="d-flex flex-wrap align-items-center gap-3">
                    <a href={CATALOG_URL} className="btn-brand button-md btn-lg-pad" target="_blank" rel="noopener" onClick={() => trackOrderClick('hero')}>
                      <WhatsappLogo size={20} weight="bold" aria-hidden="true" /> {ORDER_LABEL}
                    </a>
                    <OpenStatus className="caption-1 m-0" />
                  </div>
                  <p className="caption-2 muted hero-proof">Entrega en {DELIVERY_TIME} · Domicilio desde {money(DELIVERY_FROM)} · Efectivo, {PAY_APPS} · Único número: 311 756 3277</p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal className="hero-stage" delay={120}>
                  <Suspense fallback={<div className="viewer"><div className="viewer-skeleton" aria-hidden="true"><span /></div></div>}>
                    <ProductViewer model={model} />
                  </Suspense>
                  <div className="switch" role="group" aria-label="Elige el producto en 3D">
                    {Object.entries(MODELS).map(([k, m]) => (
                      <button key={k} type="button" className={`switch-btn button-sm ${model === k ? 'is-on' : ''}`} aria-pressed={model === k} onClick={() => { setModel(k); track('model_switch', { model: k }) }}>
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <p className="caption-5 stage-hint"><Cube size={14} aria-hidden="true" /> Arrastra o desliza para girarla</p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="section section-alt">
          <div className="container">
            <Reveal className="section-head">
              <h2 className="heading-3">Todo está en nuestro catálogo</h2>
              <p className="body-3 muted">{PRODUCT_COUNT} productos preparados desde cero ❤️‍🔥 Hamburguesas, perros, salchipapas, patacones, bebidas y más. Míralos con fotos en nuestro <a href={CATALOG_URL} target="_blank" rel="noopener" onClick={() => trackOrderClick('catalogo_menu_texto')}>catálogo de WhatsApp</a> y pide desde ahí.</p>
            </Reveal>
            <CategoryGrid onView3d={view3d} />
            <Reveal className="catalog-cta">
              <div className="card-icon"><Storefront size={32} weight="duotone" aria-hidden="true" /></div>
              <div className="flex-grow-1">
                <h3 className="heading-5 m-0">Pide todo desde nuestro catálogo de WhatsApp</h3>
                <p className="body-6 muted m-0">Ahí están los {PRODUCT_COUNT} productos con fotos. Agrégalos al carrito y envía tu pedido desde el mismo catálogo.</p>
              </div>
              <a href={CATALOG_URL} className="btn-brand button-md btn-lg-pad" target="_blank" rel="noopener" onClick={() => trackOrderClick('catalogo_completo')}>
                <WhatsappLogo size={20} weight="bold" aria-hidden="true" /> {ORDER_LABEL}
              </a>
            </Reveal>
          </div>
        </section>

        <section className="section tagline-wrap has-fx" aria-label="Nuestra promesa">
          <div className="fx-bg" aria-hidden="true">
            <div className="fx-pattern" />
            <div className="fx-glow" />
            <div className="fx-sparks">{Array.from({ length: 10 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div>
          </div>
          <div className="container">
            <TaglineReveal lines={['Del fogón a tu puerta,', 'caliente y sin vueltas.', 'Así se antoja Manizales.']} hot={['fogón', 'caliente', 'Manizales']} />
          </div>
        </section>

        <section id="pedir" className="section">
          <div className="container">
            <Reveal className="section-head">
              <h2 className="heading-3">Pedir es así de fácil</h2>
            </Reveal>
            <ol className="row g-4 list-unstyled m-0">
              {STEPS.map((s, i) => (
                <li className="col-md-4" key={s.title}>
                  <Reveal className="card-dm h-100" delay={i * 60}>
                    <div className="card-icon"><s.icon size={32} weight="duotone" aria-hidden="true" /></div>
                    <p className="caption-3 accent m-0">Paso {i + 1}</p>
                    <h3 className="heading-6">{s.title}</h3>
                    <p className="body-6 muted m-0">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal className="mt-4">
              <FastDelivery />
            </Reveal>
            <Reveal className="mt-4">
              <h3 className="heading-6 mb-3">Métodos de pago</h3>
              <PayCard />
            </Reveal>
            <Reveal className="mt-4">
              <DeliveryRates />
            </Reveal>
          </div>
        </section>

        <section id="sedes" className="section section-alt">
          <div className="container">
            <Reveal className="section-head">
              <h2 className="heading-3">Nuestras sedes</h2>
              <p className="body-3 muted">Domicilios y pedidos para recoger en tienda.</p>
              <ul className="hours list-unstyled m-0">{HOURS.map((h) => <li key={h.days} className="body-5"><Clock size={16} aria-hidden="true" /> {h.days}: {h.time}</li>)}</ul>
            </Reveal>
            <div className="row g-4">
              {SEDES.map((s, i) => (
                <div className="col-md-6" key={s.name}>
                  <Reveal className={`card-dm sede h-100 ${s.available ? '' : 'is-off'}`} delay={i * 60}>
                    <div className="card-icon"><MapPin size={32} weight="duotone" aria-hidden="true" /></div>
                    <div className="flex-grow-1">
                      <p className="caption-3 accent m-0">{s.name}</p>
                      {!s.available && <p className="badge-off caption-3 my-1">No disponible por el momento</p>}
                      <h3 className="heading-5 m-0">{s.address}</h3>
                      <p className="body-6 muted m-0">Manizales</p>
                    </div>
                    {s.available && <a className="btn-ghost button-sm" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.query)}`} target="_blank" rel="noopener">Ver mapa</a>}
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="preguntas" className="section">
          <div className="container narrow">
            <Reveal className="section-head">
              <h2 className="heading-3">Preguntas frecuentes</h2>
            </Reveal>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q} className="faq-item" onToggle={(e) => e.currentTarget.open && track('faq_open', { question: f.q })}>
                  <summary className="title-2">{f.q}<Plus size={20} className="faq-icon" aria-hidden="true" /></summary>
                  <p className="body-3 muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section final-cta has-fx">
          <div className="fx-bg" aria-hidden="true">
            <div className="fx-pattern" />
            <div className="fx-glow" />
            <div className="fx-sparks">{Array.from({ length: 8 }, (_, i) => <span key={i} style={{ '--i': i }} />)}</div>
          </div>
          <div className="container">
            <Reveal className="final-box">
              <h2 className="heading-3">¿Ya te dio hambre?</h2>
              <p className="body-3 muted">Abre el catálogo, envía tu pedido y te llega en {DELIVERY_TIME}.</p>
              <a href={CATALOG_URL} className="btn-brand button-md btn-lg-pad" target="_blank" rel="noopener" onClick={() => trackOrderClick('cta_final')}>
                <WhatsappLogo size={20} weight="bold" aria-hidden="true" /> {ORDER_LABEL}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer orderUrl={CHAT_URL} />
      <FeriaCard />
    </>
  )
}

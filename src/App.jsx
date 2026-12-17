import { lazy, Suspense, useState } from 'react'
import {
  ForkKnife, WhatsappLogo, Moped, MapPin,
  InstagramLogo, Cube, Plus, Clock, Storefront, ArrowDown,
} from '@phosphor-icons/react'
import MenuTabs from './components/MenuTabs.jsx'
import OrderFlow from './components/OrderFlow.jsx'
import PayCard from './components/PayCard.jsx'
import { PAY_APPS } from './payment.js'
import { SEDES } from './sedes.js'
import { HOURS, CATALOG_URL, CATEGORIES, money, fromPrice } from './menu.js'
import Nav from './components/Nav.jsx'
import Logo from './components/Logo.jsx'
import Reveal from './components/Reveal.jsx'
import TaglineReveal from './components/TaglineReveal.jsx'
import { MODELS } from './models.js'
import { trackOrderClick } from './analytics.js'

// three.js se carga aparte para que el texto aparezca primero
const ProductViewer = lazy(() => import('./components/ProductViewer.jsx'))

const PHONE = '573117563277'
const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`
const ORDER_URL = wa('Hola Domi Manieje, quiero hacer un pedido.')

// Datos pendientes de confirmar con el negocio: se muestran marcados
const Ph = ({ children }) => <span className="ph">{children}</span>

const STEPS = [
  { icon: ForkKnife, title: 'Arma tu pedido', text: 'Agrega productos aquí o míralos todos en nuestro catálogo de WhatsApp.' },
  { icon: WhatsappLogo, title: 'Envíalo por WhatsApp', text: 'Tu pedido llega escrito al 311 756 3277, con total y dirección. Te confirmamos por el chat.' },
  { icon: Moped, title: 'Recíbelo en casa', text: 'Te lo llevamos caliente hasta la puerta. Domicilio $7.000 en Manizales; $9.000 a La Enea y Villa María.' },
]

const FAQ = [
  { q: '¿Hasta dónde llevan domicilios?', a: <>Llevamos a Manizales y Villa María. Si no sabes si llegamos a tu barrio, pregúntanos por WhatsApp antes de pedir.</> },
  { q: '¿Cómo hago mi pedido?', a: <>Escríbenos al WhatsApp 311 756 3277. Es nuestro único número, así que desconfía de cualquier otro.</> },
  { q: '¿Cuánto cuesta el domicilio?', a: <>En Manizales el domicilio cuesta $7.000. A La Enea y Villa María cuesta $9.000.</> },
  { q: '¿Cómo puedo pagar?', a: <>En efectivo al recibir o por transferencia a {PAY_APPS}. Al enviar tu pedido eliges cómo pagar; si es transferencia, te respondemos por WhatsApp con los datos. Hazla antes de que llegue el domiciliario: así agilizamos la entrega y verificamos que sea exacta y segura.</> },
  { q: '¿Cuál es el horario de atención?', a: <>De lunes a viernes de 6:00 PM a 2:00 AM. Sábados y domingos atendemos hasta las 4:00 AM.</> },
  { q: '¿Puedo recoger mi pedido en una sede?', a: <>Sí. Al armar tu pedido elige "Recoger en tienda" y no pagas domicilio. Por ahora puedes recoger en la sede La Estrella; la de Chipre no está disponible por el momento.</> },
  { q: '¿Dónde veo las promociones?', a: <>Las publicamos en nuestro Instagram: <a href="https://www.instagram.com/comidas.rapidas.domi.manieje" target="_blank" rel="noopener">instagram.com/comidas.rapidas.domi.manieje</a></> },
  { q: '¿Dónde veo todos los productos?', a: <>En nuestro <a href={CATALOG_URL} target="_blank" rel="noopener" onClick={() => trackOrderClick('catalogo_preguntas')}>catálogo de WhatsApp</a> está el menú completo, con fotos y más productos de los que ves aquí.</> },
]

export default function App() {
  const [model, setModel] = useState('burger')
  const [tab, setTab] = useState(CATEGORIES[0].id)
  const modelCat = CATEGORIES.find((c) => c.model === model)
  const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')

  // Del 3D al menú: abre la categoría del producto que se está viendo
  const seeOptions = () => {
    setTab(modelCat.id)
    document.getElementById('menu')?.scrollIntoView({ behavior: smooth() })
  }

  const view3d = (m) => {
    setModel(m)
    document.getElementById('inicio')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      <a href="#contenido" className="skip-link button-sm">Saltar al contenido</a>
      <Nav orderUrl={ORDER_URL} />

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
                  <p className="badge-pill caption-1">Domicilios en Manizales y Villa María</p>
                  <h1 className="heading-1 hero-title">Sabor que te conquista,<br />directo a tu puerta</h1>
                  <p className="body-3 hero-sub">Hamburguesas, perros, arepas y salchipapas hechos al momento. Arma tu pedido aquí, te llega listo a WhatsApp y te lo llevamos caliente.</p>
                  <div className="d-flex flex-wrap align-items-center gap-3">
                    <a href="#menu" className="btn-brand button-md btn-lg-pad">
                      Arma tu pedido <ArrowDown size={20} weight="bold" aria-hidden="true" />
                    </a>
                    <a href={ORDER_URL} className="text-link caption-1" target="_blank" rel="noopener" onClick={() => trackOrderClick('hero')}>
                      <WhatsappLogo size={16} aria-hidden="true" /> o escríbenos directo
                    </a>
                  </div>
                  <p className="caption-2 hero-proof">
                    <Clock size={16} aria-hidden="true" /> Lunes a viernes de 6:00 PM a 2:00 AM · Fin de semana hasta las 4:00 AM
                  </p>
                  <p className="caption-2 hero-proof mt-2">
                    <InstagramLogo size={16} aria-hidden="true" /> Más de 5.900 personas nos siguen en Instagram
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal className="hero-stage" delay={120}>
                  <Suspense fallback={<div className="viewer"><div className="viewer-skeleton" aria-hidden="true"><span /></div></div>}>
                    <ProductViewer model={model} />
                  </Suspense>
                  <div className="switch" role="group" aria-label="Elige el producto en 3D">
                    {Object.entries(MODELS).map(([k, m]) => (
                      <button key={k} type="button" className={`switch-btn button-sm ${model === k ? 'is-on' : ''}`} aria-pressed={model === k} onClick={() => setModel(k)}>
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <div className="stage-info">
                    <p className="body-5 m-0">{modelCat.label} desde <span className="item-price">{money(fromPrice(modelCat))}</span></p>
                    <button type="button" className="btn-ghost button-sm" onClick={seeOptions}>Ver opciones</button>
                  </div>
                  <p className="caption-5 stage-hint"><Cube size={14} aria-hidden="true" /> Desliza de lado para girarla</p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="section section-alt">
          <div className="container">
            <Reveal className="section-head">
              <h2 className="heading-3">El menú del rey</h2>
              <p className="body-3 muted">Agrega lo que quieras y envía todo en un solo mensaje. El menú completo, con fotos, está en el <a href={CATALOG_URL} target="_blank" rel="noopener" onClick={() => trackOrderClick('catalogo_menu_texto')}>catálogo de WhatsApp</a>.</p>
            </Reveal>
            <MenuTabs tab={tab} onTab={setTab} onView3d={view3d} />
            <Reveal className="catalog-cta">
              <div className="card-icon"><Storefront size={32} weight="duotone" aria-hidden="true" /></div>
              <div className="flex-grow-1">
                <h3 className="heading-5 m-0">¿Buscas algo más? El menú completo está en WhatsApp</h3>
                <p className="body-6 muted m-0">Aquí ves los favoritos. En nuestro catálogo de WhatsApp están todos los productos, con fotos, y pides desde ahí mismo.</p>
              </div>
              <a href={CATALOG_URL} className="btn-brand button-md btn-lg-pad" target="_blank" rel="noopener" onClick={() => trackOrderClick('catalogo_completo')}>
                <WhatsappLogo size={20} weight="bold" aria-hidden="true" /> Ver catálogo completo
              </a>
            </Reveal>
            <p className="caption-2 muted mt-3 mb-0">Precios en pesos colombianos. Domicilio $7.000 en Manizales y $9.000 a La Enea y Villa María.</p>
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
              <h3 className="heading-6 mb-3">Métodos de pago</h3>
              <PayCard />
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
                <details key={f.q} className="faq-item">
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
              <p className="body-3 muted">Escríbenos y en minutos tu pedido va en camino.</p>
              <a href={ORDER_URL} className="btn-brand button-md btn-lg-pad" target="_blank" rel="noopener" onClick={() => trackOrderClick('cta_final')}>
                <WhatsappLogo size={20} weight="bold" aria-hidden="true" /> Pedir por WhatsApp
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container d-flex flex-wrap gap-4 justify-content-between align-items-center">
          <div className="d-flex flex-column gap-2">
            <Logo size="md" />
            <p className="caption-2 muted m-0">Comidas rápidas a domicilio · Manizales y Villa María</p>
          </div>
          <div className="d-flex flex-wrap gap-3">
            <a className="footer-link body-5" href="https://www.instagram.com/comidas.rapidas.domi.manieje/" target="_blank" rel="noopener"><InstagramLogo size={18} aria-hidden="true" /> Instagram</a>
            <a className="footer-link body-5" href={ORDER_URL} target="_blank" rel="noopener" onClick={() => trackOrderClick('footer')}><WhatsappLogo size={18} aria-hidden="true" /> 311 756 3277</a>
          </div>
        </div>
        <div className="container"><p className="caption-5 muted mt-4 mb-0">© 2026 Domi Manieje · #DomiManieje</p></div>
      </footer>
      <OrderFlow />
    </>
  )
}

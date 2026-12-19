import { Hamburger, Fire, BowlFood, Leaf, Cube, WhatsappLogo } from '@phosphor-icons/react'
import { CATEGORIES, CATALOG_URL } from '../menu.js'
import { trackOrderClick } from '../analytics.js'
import Reveal from './Reveal.jsx'

const ICONS = { hamburguesas: Hamburger, perros: Fire, salchipapas: BowlFood, patacones: Leaf }

// Lo que ofrecemos, sin productos ni precios: cada tarjeta lleva al catálogo de WhatsApp
export default function CategoryGrid({ onView3d }) {
  return (
    <ul className="row g-4 list-unstyled m-0">
      {CATEGORIES.map((c, i) => {
        const Icon = ICONS[c.id]
        return (
          <li className="col-sm-6 col-lg-3" key={c.id}>
            <Reveal className="card-dm cat-card h-100" delay={i * 60}>
              <div className="cat-top">
                <div className="card-icon"><Icon size={32} weight="duotone" aria-hidden="true" /></div>
                {c.model && (
                  <button type="button" className="btn-ghost button-sm" onClick={() => onView3d(c.model)} aria-label={`Ver ${c.label.toLowerCase()} en 3D`}>
                    <Cube size={16} aria-hidden="true" /> 3D
                  </button>
                )}
              </div>
              <h3 className="heading-5">{c.label}</h3>
              <p className="body-6 muted">{c.text}</p>
              <a href={CATALOG_URL} className="text-link caption-1 cat-link" target="_blank" rel="noopener" onClick={() => trackOrderClick(`catalogo_${c.id}`)}>
                <WhatsappLogo size={16} aria-hidden="true" /> Ver en el catálogo
              </a>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}

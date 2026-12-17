import { useRef } from 'react'
import { Cube } from '@phosphor-icons/react'
import { CATEGORIES, money, toItem } from '../menu.js'
import Stepper from './Stepper.jsx'

export default function MenuTabs({ tab, onTab, onView3d }) {
  const refs = useRef({})
  const cat = CATEGORIES.find((c) => c.id === tab) || CATEGORIES[0]

  const onKey = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = CATEGORIES[(i + d + CATEGORIES.length) % CATEGORIES.length]
    onTab(next.id)
    refs.current[next.id]?.focus()
  }

  // La pestaña activa siempre visible en el carrusel del celular
  const select = (id) => {
    onTab(id)
    refs.current[id]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }

  return (
    <div className="menu-box">
      <div className="tabs" role="tablist" aria-label="Categorías del menú">
        {CATEGORIES.map((c, i) => (
          <button
            key={c.id} ref={(el) => (refs.current[c.id] = el)} type="button" role="tab"
            id={`tab-${c.id}`} aria-controls={`panel-${c.id}`} aria-selected={cat.id === c.id}
            tabIndex={cat.id === c.id ? 0 : -1} className={`tab button-sm ${cat.id === c.id ? 'is-on' : ''}`}
            onClick={() => select(c.id)} onKeyDown={(e) => onKey(e, i)}
          >{c.label}</button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} className="panel" key={cat.id}>
        <div className="panel-head">
          <h3 className="heading-5 m-0">{cat.label}</h3>
          {cat.model && (
            <button type="button" className="btn-ghost button-sm" onClick={() => onView3d(cat.model)}>
              <Cube size={16} aria-hidden="true" /> Ver en 3D
            </button>
          )}
        </div>
        <ul className="items list-unstyled m-0">
          {cat.items.map((row) => {
            const item = toItem(cat, row)
            return (
              <li key={item.key} className="item">
                <div className="item-text">
                  <span className="title-3">{row[0]}</span>
                  <span className="title-3 item-price">{money(row[1])}</span>
                </div>
                <Stepper item={item} />
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

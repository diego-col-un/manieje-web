import { Minus, Plus } from '@phosphor-icons/react'
import { useCart } from '../cart.jsx'

// "Agregar" se convierte en un contador − 1 + al tocarlo
export default function Stepper({ item, compact = false }) {
  const { qtyOf, add, dec } = useCart()
  const qty = qtyOf(item.key)
  if (!qty) {
    return (
      <button type="button" className={`add-btn button-sm ${compact ? 'is-compact' : ''}`} onClick={() => add(item)} aria-label={`Agregar ${item.name} al pedido`}>
        <Plus size={16} weight="bold" aria-hidden="true" /><span className={compact ? 'visually-hidden' : ''}>Agregar</span>
      </button>
    )
  }
  return (
    <div className="stepper" role="group" aria-label={`Cantidad de ${item.name}`}>
      <button type="button" onClick={() => dec(item.key)} aria-label={qty === 1 ? `Quitar ${item.name}` : `Una ${item.name} menos`}><Minus size={16} weight="bold" aria-hidden="true" /></button>
      <span className="title-3" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => add(item)} aria-label={`Una ${item.name} más`} disabled={qty >= 20}><Plus size={16} weight="bold" aria-hidden="true" /></button>
    </div>
  )
}

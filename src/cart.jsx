import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

// Pedido del cliente: se guarda en el navegador para que no se pierda si cierra la página
const KEY = 'manieje.cart.v1'
const CartCtx = createContext(null)

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

function reducer(items, a) {
  switch (a.type) {
    case 'add': {
      const i = items.findIndex((x) => x.key === a.item.key)
      if (i === -1) return [...items, { ...a.item, qty: 1 }]
      return items.map((x, j) => (j === i ? { ...x, qty: Math.min(x.qty + 1, 20) } : x))
    }
    case 'dec':
      return items.flatMap((x) => (x.key !== a.key ? [x] : x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : []))
    case 'clear':
      return []
    default:
      return items
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* sin almacenamiento */ } }, [items])
  const value = useMemo(() => {
    const count = items.reduce((s, x) => s + x.qty, 0)
    const subtotal = items.reduce((s, x) => s + x.qty * x.price, 0)
    return {
      items, count, subtotal,
      qtyOf: (key) => items.find((x) => x.key === key)?.qty || 0,
      add: (item) => dispatch({ type: 'add', item }),
      dec: (key) => dispatch({ type: 'dec', key }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [items])
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const useCart = () => useContext(CartCtx)

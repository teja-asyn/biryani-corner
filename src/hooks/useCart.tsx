import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { MenuItem } from '@/types'
import { getLowestPrice } from '@/utils'

export interface CartLine {
  item: MenuItem
  quantity: number
}

interface CartContextValue {
  lines: CartLine[]
  totalItems: number
  totalPrice: number
  addItem: (item: MenuItem) => void
  removeItem: (itemId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])

  const addItem = useCallback((item: MenuItem) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.item.id === item.id)
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l,
        )
      }
      return [...prev, { item, quantity: 1 }]
    })
  }, [])

  const removeItem = useCallback((itemId: string) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.item.id === itemId)
      if (!existing) return prev
      if (existing.quantity <= 1) return prev.filter((l) => l.item.id !== itemId)
      return prev.map((l) =>
        l.item.id === itemId ? { ...l, quantity: l.quantity - 1 } : l,
      )
    })
  }, [])

  const clearCart = useCallback(() => setLines([]), [])

  const totalItems = lines.reduce((s, l) => s + l.quantity, 0)
  const totalPrice = lines.reduce(
    (s, l) => s + getLowestPrice(l.item.price) * l.quantity,
    0,
  )

  return (
    <CartContext.Provider
      value={{ lines, totalItems, totalPrice, addItem, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

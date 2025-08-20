import { create } from 'zustand'

export interface CartItem { productId: string; quantity: number; pointCost: number; name: string }
export interface CartState {
  items: Record<string, CartItem>
  add: (item: CartItem) => void
  remove: (productId: string) => void
  clear: () => void
  totalPoints: () => number
}

export const useCart = create<CartState>((set, get) => ({
  items: {},
  add: (item) => set((state) => {
    const existing = state.items[item.productId]
    const quantity = (existing?.quantity || 0) + item.quantity
    return { items: { ...state.items, [item.productId]: { ...item, quantity } } }
  }),
  remove: (productId) => set((state) => {
    const copy = { ...state.items }
    delete copy[productId]
    return { items: copy }
  }),
  clear: () => set({ items: {} }),
  totalPoints: () => Object.values(get().items).reduce((sum, it) => sum + it.pointCost * it.quantity, 0),
}))


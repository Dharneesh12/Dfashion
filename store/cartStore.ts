import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
  quantity: number
  size?: string
  color?: string
  category?: string
}

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string, size?: string, color?: string) => void
  updateQty: (productId: string, qty: number, size?: string, color?: string) => void
  clearCart: () => void
  total: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find(
          (i) => i.productId === item.productId && i.size === item.size && i.color === item.color
        )
        if (existing) {
          set({ items: get().items.map((i) =>
            i.productId === item.productId && i.size === item.size && i.color === item.color
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          )})
        } else {
          set({ items: [...get().items, { ...item, id: `${item.productId}-${item.size}-${item.color}-${Date.now()}` }] })
        }
      },
      removeItem: (productId, size, color) => {
        set({ items: get().items.filter(
          (i) => !(i.productId === productId && i.size === size && i.color === color)
        )})
      },
      updateQty: (productId, qty, size, color) => {
        if (qty <= 0) {
          get().removeItem(productId, size, color)
          return
        }
        set({ items: get().items.map((i) =>
          i.productId === productId && i.size === size && i.color === color
            ? { ...i, quantity: qty }
            : i
        )})
      },
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: 'devo-cart' }
  )
)

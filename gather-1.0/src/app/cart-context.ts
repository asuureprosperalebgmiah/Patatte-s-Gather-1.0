import { createContext } from 'react'
import type { CartItem, MenuItem } from '../types/menu'

export type CartContextValue = {
  cartItems: CartItem[]
  itemCount: number
  totalPrice: number
  addItem: (item: MenuItem) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
)

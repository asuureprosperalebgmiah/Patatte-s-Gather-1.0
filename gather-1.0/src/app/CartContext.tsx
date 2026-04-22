import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CartItem, MenuItem } from '../types/menu'
import { CartContext } from './cart-context'

const CART_STORAGE_KEY = 'gather-cart'

type CartProviderProps = {
  children: ReactNode
}

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') {
    return false
  }

  const cartItem = value as CartItem

  return (
    typeof cartItem.quantity === 'number' &&
    cartItem.quantity > 0 &&
    !!cartItem.item &&
    typeof cartItem.item.id === 'string' &&
    typeof cartItem.item.categoryId === 'string' &&
    typeof cartItem.item.name === 'string' &&
    typeof cartItem.item.description === 'string' &&
    typeof cartItem.item.price === 'number' &&
    typeof cartItem.item.imageUrl === 'string'
  )
}

function readStoredCart(): CartItem[] {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY)

    if (!storedCart) {
      return []
    }

    const parsedCart = JSON.parse(storedCart) as unknown

    if (!Array.isArray(parsedCart)) {
      return []
    }

    return parsedCart.filter(isValidCartItem)
  } catch {
    return []
  }
}

function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => readStoredCart())

  const addItem = (item: MenuItem) => {
    setCartItems((currentCartItems) => {
      const existingItem = currentCartItems.find(
        (cartItem) => cartItem.item.id === item.id,
      )

      if (existingItem) {
        return currentCartItems.map((cartItem) =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      }

      return [...currentCartItems, { item, quantity: 1 }]
    })
  }

  const removeItem = (itemId: string) => {
    setCartItems((currentCartItems) =>
      currentCartItems.filter((cartItem) => cartItem.item.id !== itemId),
    )
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    setCartItems((currentCartItems) => {
      if (quantity <= 0) {
        return currentCartItems.filter((cartItem) => cartItem.item.id !== itemId)
      }

      return currentCartItems.map((cartItem) =>
        cartItem.item.id === itemId ? { ...cartItem, quantity } : cartItem,
      )
    })
  }

  const clearCart = () => {
    setCartItems([])
  }

  useEffect(() => {
    if (cartItems.length === 0) {
      window.localStorage.removeItem(CART_STORAGE_KEY)
      return
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const itemCount = useMemo(
    () =>
      cartItems.reduce((total, cartItem) => total + cartItem.quantity, 0),
    [cartItems],
  )

  const totalPrice = useMemo(
    () =>
      cartItems.reduce(
        (total, cartItem) => total + cartItem.item.price * cartItem.quantity,
        0,
      ),
    [cartItems],
  )

  const value = useMemo(
    () => ({
      cartItems,
      itemCount,
      totalPrice,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [cartItems, itemCount, totalPrice],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export { CartProvider }

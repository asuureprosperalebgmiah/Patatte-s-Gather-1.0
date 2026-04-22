export type EventInfo = {
  title: string
  date: string
  guestCount: number
  location: string
}

export type MenuCategory = {
  id: string
  name: string
  description: string
}

export type MenuItem = {
  id: string
  categoryId: string
  name: string
  description: string
  price: number
  imageUrl: string
}

export type CartItem = {
  item: MenuItem
  quantity: number
}

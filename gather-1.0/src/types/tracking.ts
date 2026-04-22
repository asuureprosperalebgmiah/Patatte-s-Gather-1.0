export type TrackingStatus =
  | 'Order Placed'
  | 'Order Confirmed'
  | 'Preparing'
  | 'Ready for Pickup'
  | 'Out for Delivery'
  | 'Delivered'

export type CheckoutFormValues = {
  fullName: string
  phone: string
  email: string
  address: string
}

export type TrackingStep = {
  id: string
  label: string
  time?: string
  state: 'completed' | 'current' | 'pending'
}

export type TrackingItem = {
  id: string
  name: string
  quantity: number
  price: number
}

export type CustomerInfo = {
  name: string
  phone: string
  email: string
}

export type TrackingOrder = {
  reference: string
  orderedAt: string
  customer: CustomerInfo
  vendorName: string
  eventTitle: string
  eventDate: string
  location: string
  deliveryAddress: string
  status: TrackingStatus
  progressSteps: TrackingStep[]
  items: TrackingItem[]
  total: number
}

export type OrderStatus = TrackingStatus
export type TrackedOrder = TrackingOrder
export type TrackedOrderItem = TrackingItem

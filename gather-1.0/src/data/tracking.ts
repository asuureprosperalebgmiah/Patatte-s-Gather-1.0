import type { TrackingOrder, TrackingStatus, TrackingStep } from '../types/tracking'

const TRACKED_ORDERS_STORAGE_KEY = 'gather-tracked-orders'
const REFERENCE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
const REFERENCE_DIGITS = '0123456789'

function buildProgressSteps(status: TrackingStatus): TrackingStep[] {
  const stepLabels: Array<TrackingStep['label']> = [
    'Order Placed',
    'Order Confirmed',
    'Preparing',
    'Ready for Pickup',
    'Out for Delivery',
    'Delivered',
  ]

  const currentStepIndex = stepLabels.findIndex((label) => label === status)

  return stepLabels.map((label, index) => ({
    id: label.toLowerCase().replace(/\s+/g, '-'),
    label,
    state:
      index < currentStepIndex
        ? 'completed'
        : index === currentStepIndex
          ? 'current'
          : 'pending',
  }))
}

export const mockTrackedOrders: TrackingOrder[] = [
  {
    reference: 'K3M8L1',
    orderedAt: 'Today at 10:15 AM',
    customer: {
      name: 'Alex Johnson',
      phone: '+44 7700 900123',
      email: 'alex@example.com',
    },
    vendorName: 'Capitol Catering',
    eventTitle: 'Spring Launch Reception',
    eventDate: 'Friday, May 16 at 6:30 PM',
    location: 'Riverside Loft, London',
    deliveryAddress: 'Riverside Loft, London',
    status: 'Ready for Pickup',
    progressSteps: buildProgressSteps('Ready for Pickup'),
    items: [
      {
        id: 'tracked-1',
        name: 'Roasted Tomato Crostini',
        quantity: 2,
        price: 7.5,
      },
      {
        id: 'tracked-2',
        name: 'Herb Chicken Tray',
        quantity: 1,
        price: 18,
      },
      {
        id: 'tracked-3',
        name: 'Mini Lemon Tarts',
        quantity: 2,
        price: 6,
      },
    ],
    total: 39,
  },
  {
    reference: 'F8R2N6',
    orderedAt: 'Yesterday at 4:40 PM',
    customer: {
      name: 'Jamie Patel',
      phone: '+44 7700 900456',
      email: 'jamie@example.com',
    },
    vendorName: 'Capitol Catering',
    eventTitle: 'Boardroom Lunch',
    eventDate: 'Tuesday, May 20 at 12:00 PM',
    location: '25 Market Square, London',
    deliveryAddress: '25 Market Square, London',
    status: 'Out for Delivery',
    progressSteps: buildProgressSteps('Out for Delivery'),
    items: [
      {
        id: 'tracked-4',
        name: 'Wild Mushroom Pasta',
        quantity: 3,
        price: 16.5,
      },
      {
        id: 'tracked-5',
        name: 'Chocolate Berry Cups',
        quantity: 3,
        price: 6.5,
      },
    ],
    total: 69,
  },
]

function getRandomCharacter(source: string) {
  const index = Math.floor(Math.random() * source.length)
  return source[index]
}

function buildReferenceCandidate() {
  return [
    getRandomCharacter(REFERENCE_LETTERS),
    getRandomCharacter(REFERENCE_DIGITS),
    getRandomCharacter(REFERENCE_LETTERS),
    getRandomCharacter(REFERENCE_DIGITS),
    getRandomCharacter(REFERENCE_LETTERS),
    getRandomCharacter(REFERENCE_DIGITS),
  ].join('')
}

function isValidTrackedOrder(value: unknown): value is TrackingOrder {
  if (!value || typeof value !== 'object') {
    return false
  }

  const order = value as TrackingOrder

  return (
    typeof order.reference === 'string' &&
    typeof order.orderedAt === 'string' &&
    !!order.customer &&
    typeof order.customer.name === 'string' &&
    typeof order.customer.phone === 'string' &&
    typeof order.customer.email === 'string' &&
    typeof order.vendorName === 'string' &&
    typeof order.eventTitle === 'string' &&
    typeof order.eventDate === 'string' &&
    typeof order.location === 'string' &&
    typeof order.deliveryAddress === 'string' &&
    typeof order.status === 'string' &&
    Array.isArray(order.progressSteps) &&
    order.progressSteps.every(
      (step) =>
        typeof step.id === 'string' &&
        typeof step.label === 'string' &&
        typeof step.state === 'string',
    ) &&
    Array.isArray(order.items) &&
    order.items.every(
      (item) =>
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.quantity === 'number' &&
        typeof item.price === 'number',
    ) &&
    typeof order.total === 'number'
  )
}

function readStoredTrackedOrders(): TrackingOrder[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedOrders = window.localStorage.getItem(TRACKED_ORDERS_STORAGE_KEY)

    if (!storedOrders) {
      return []
    }

    const parsedOrders = JSON.parse(storedOrders) as unknown

    if (!Array.isArray(parsedOrders)) {
      return []
    }

    return parsedOrders.filter(isValidTrackedOrder)
  } catch {
    return []
  }
}

export function getTrackedOrders(): TrackingOrder[] {
  return [...readStoredTrackedOrders(), ...mockTrackedOrders]
}

export function generateOrderReference() {
  const existingReferences = new Set(
    getTrackedOrders().map((order) => order.reference.toUpperCase()),
  )

  let nextReference = buildReferenceCandidate()

  while (existingReferences.has(nextReference)) {
    nextReference = buildReferenceCandidate()
  }

  return nextReference
}

export function saveTrackedOrder(order: TrackingOrder) {
  if (typeof window === 'undefined') {
    return
  }

  const storedOrders = readStoredTrackedOrders()
  const nextOrders = [order, ...storedOrders.filter((item) => item.reference !== order.reference)]

  window.localStorage.setItem(
    TRACKED_ORDERS_STORAGE_KEY,
    JSON.stringify(nextOrders),
  )
}

export { buildProgressSteps }

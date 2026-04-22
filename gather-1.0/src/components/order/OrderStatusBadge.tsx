import type { TrackingStatus } from '../../types/tracking'

type OrderStatusBadgeProps = {
  status: TrackingStatus
}

const statusClasses: Record<TrackingStatus, string> = {
  'Order Placed': 'bg-red-100 text-red-700',
  'Order Confirmed': 'bg-orange-100 text-orange-800',
  Preparing: 'bg-amber-100 text-amber-800',
  'Ready for Pickup': 'bg-blue-100 text-blue-800',
  'Out for Delivery': 'bg-purple-100 text-purple-800',
  Delivered: 'bg-green-100 text-green-800',
}

function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-lg px-3 py-1 text-sm font-medium ${statusClasses[status]}`}
    >
      {status}
    </span>
  )
}

export default OrderStatusBadge

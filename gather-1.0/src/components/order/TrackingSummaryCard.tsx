import type { TrackingOrder } from '../../types/tracking'
import OrderStatusBadge from './OrderStatusBadge'

type TrackingSummaryCardProps = {
  order: TrackingOrder
}

function TrackingSummaryCard({ order }: TrackingSummaryCardProps) {
  return (
    <section className="rounded-2xl bg-[#ef0000] p-6 text-white shadow-[0_8px_24px_rgba(239,0,0,0.2)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-red-100">Order Reference</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight">
            {order.reference}
          </h3>
          <p className="mt-3 text-sm text-red-50">
            Ordered by {order.customer.name} on {order.orderedAt}
          </p>
        </div>

        <OrderStatusBadge status={order.status} />
      </div>
    </section>
  )
}

export default TrackingSummaryCard

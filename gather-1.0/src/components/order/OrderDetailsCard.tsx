import type { TrackingOrder } from '../../types/tracking'

type OrderDetailsCardProps = {
  order: TrackingOrder
}

function OrderDetailsCard({ order }: OrderDetailsCardProps) {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_10px_26px_rgba(15,23,42,0.08)] sm:p-10">
      <div>
        <h3 className="text-[2rem] font-semibold tracking-tight text-slate-950">
          Order Details
        </h3>
        <p className="mt-2 text-base text-slate-500">
          Review customer details, delivery information, and ordered items.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Customer Information
          </p>
          <div className="mt-4 space-y-3 text-base text-slate-700">
            <p>{order.customer.name}</p>
            <p>{order.customer.phone}</p>
            <p>{order.customer.email}</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Delivery Address
          </p>
          <div className="mt-4 space-y-3 text-base text-slate-700">
            <p>{order.deliveryAddress}</p>
            <p>{order.eventDate}</p>
            <p>{order.location}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-slate-200 pt-8">
        <div className="space-y-5">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-6 text-base"
            >
              <p className="font-medium text-slate-700">
                {item.quantity}x {item.name}
              </p>
              <p className="whitespace-nowrap font-semibold text-slate-950">
                ₵{(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-7">
          <span className="text-[1.05rem] font-semibold text-slate-950">
            Total
          </span>
          <span className="text-[2.15rem] font-bold tracking-tight text-[#ef0000]">
            ₵{order.total.toFixed(2)}
          </span>
        </div>
      </div>
    </section>
  )
}

export default OrderDetailsCard

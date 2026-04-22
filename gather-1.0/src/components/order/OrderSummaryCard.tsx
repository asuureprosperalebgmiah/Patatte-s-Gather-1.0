import type { CartItem } from '../../types/menu'

type OrderSummaryCardProps = {
  cartItems: CartItem[]
  totalPrice: number
}

function OrderSummaryCard({
  cartItems,
  totalPrice,
}: OrderSummaryCardProps) {
  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-8 shadow-[0_10px_26px_rgba(15,23,42,0.08)] lg:sticky lg:top-32 sm:p-10">
      <div>
        <h2 className="text-[1.4rem] font-semibold tracking-tight text-slate-950">
          Order Summary
        </h2>
      </div>

      <div className="mt-12 space-y-5">
        {cartItems.map(({ item, quantity }) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-6 text-base"
          >
            <p className="min-w-0 font-normal text-slate-700">
              {quantity}x {item.name}
            </p>
            <p className="whitespace-nowrap font-semibold text-slate-950">
              ₵{(item.price * quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-slate-200 pt-7">
        <div className="flex items-center justify-between">
          <span className="text-[1.05rem] font-semibold text-slate-950">
            Total
          </span>
          <span className="text-[1.8rem] font-bold tracking-tight text-[#ef0000]">
            ₵{totalPrice.toFixed(2)}
          </span>
        </div>
      </div>
    </aside>
  )
}

export default OrderSummaryCard

type OrderNotFoundStateProps = {
  reference: string
}

function OrderNotFoundState({ reference }: OrderNotFoundStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <h2 className="text-2xl font-semibold text-slate-900">Order not found</h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">
        We could not find an order for reference "{reference}". Please check the
        code and try again.
      </p>
    </div>
  )
}

export default OrderNotFoundState

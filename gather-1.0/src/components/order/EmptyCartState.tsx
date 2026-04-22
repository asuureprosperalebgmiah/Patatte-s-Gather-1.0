import { Link } from 'react-router-dom'

function EmptyCartState() {
  return (
    <div className="rounded-[26px] border border-dashed border-gray-300 bg-white p-8 text-center shadow-sm ring-1 ring-gray-200/70">
      <h2 className="text-2xl font-semibold text-gray-900">Your cart is empty</h2>
      <p className="mt-3 text-sm leading-6 text-gray-600">
        Add a few menu items first, then come back here to review the order and
        customer details.
      </p>
      <Link
        to="/menu"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-red-600 px-5 text-sm font-medium text-white transition hover:bg-red-700"
      >
        Back to Menu
      </Link>
    </div>
  )
}

export default EmptyCartState

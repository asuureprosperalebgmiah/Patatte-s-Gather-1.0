import { Link } from 'react-router-dom'
import type { CartItem } from '../../types/menu'

type CartSummaryProps = {
  cartItems: CartItem[]
  itemCount: number
  totalPrice: number
}

function CartSummary({ cartItems, itemCount, totalPrice }: CartSummaryProps) {
  return (
    <aside className="rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-gray-200/90 sm:p-6 lg:sticky lg:top-24">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
          Cart summary
        </h3>
        <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-700">
          {itemCount} item{itemCount === 1 ? '' : 's'}
        </span>
      </div>

      {cartItems.length > 0 ? (
        <div className="mt-5 space-y-3">
          {cartItems.map(({ item, quantity }) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-2xl bg-gray-50 p-3.5"
            >
              <div>
                <p className="font-medium text-gray-900">{item.name}</p>
                <p className="mt-1 text-sm text-gray-500">Qty: {quantity}</p>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                ₵{(item.price * quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-600">
          Your cart is empty. Add a few menu items to get started.
        </div>
      )}

      <div className="mt-6 border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Total</span>
          <span className="text-lg font-semibold text-gray-900">
            ₵{totalPrice.toFixed(2)}
          </span>
        </div>
      </div>

      <Link
        to="/checkout"
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-red-600 px-4 text-sm font-medium text-white transition hover:bg-red-700"
      >
        Continue to Checkout
      </Link>
    </aside>
  )
}

export default CartSummary

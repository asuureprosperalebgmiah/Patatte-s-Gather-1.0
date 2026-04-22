import { Link, useNavigate } from 'react-router-dom'
import useCart from '../app/useCart'
import CheckoutForm from '../components/order/CheckoutForm'
import EmptyCartState from '../components/order/EmptyCartState'
import OrderSummaryCard from '../components/order/OrderSummaryCard'
import StickyHeader from '../components/order/StickyHeader'
import { eventInfo, vendorName } from '../data/menu'
import {
  buildProgressSteps,
  generateOrderReference,
  saveTrackedOrder,
} from '../data/tracking'
import type { CheckoutFormValues, TrackingOrder } from '../types/tracking'

function CheckoutPage() {
  const navigate = useNavigate()
  const {
    cartItems,
    clearCart,
    totalPrice,
  } = useCart()

  const handleCheckoutSubmit = (values: CheckoutFormValues) => {
    const reference = generateOrderReference()
    const total = cartItems.reduce(
      (sum, cartItem) => sum + cartItem.item.price * cartItem.quantity,
      0,
    )
    const orderedAt = new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date())

    const order: TrackingOrder = {
      reference,
      orderedAt,
      customer: {
        name: values.fullName,
        phone: values.phone,
        email: values.email,
      },
      vendorName,
      eventTitle: eventInfo.title,
      eventDate: eventInfo.date,
      location: eventInfo.location,
      deliveryAddress: values.address,
      status: 'Order Placed',
      progressSteps: buildProgressSteps('Order Placed'),
      items: cartItems.map((cartItem) => ({
        id: cartItem.item.id,
        name: cartItem.item.name,
        quantity: cartItem.quantity,
        price: cartItem.item.price,
      })),
      total,
    }

    saveTrackedOrder(order)
    clearCart()
    navigate(`/success?reference=${encodeURIComponent(reference)}`)
  }

  return (
    <main className="min-h-screen bg-[#f6f7f8] pt-20 sm:pt-24">
      <StickyHeader
        eventTitle={eventInfo.title}
        subtitle="Powered by Patatte"
        titleClassName="font-bold text-[#ef0000] sm:text-[30px]"
        containerClassName="max-w-[1280px]"
      />

      <section className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        {cartItems.length === 0 ? (
          <EmptyCartState />
        ) : (
          <div className="space-y-6">
            <div className="space-y-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
              >
                <span aria-hidden="true">←</span>
                <span>Back to Menu</span>
              </Link>

              <div>
                <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                  Customer Information
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">
                  Please fill in your details to complete your order from{' '}
                  {vendorName}.
                </p>
              </div>
            </div>

            <div className="grid gap-8 xl:grid-cols-2 xl:items-start">
              <CheckoutForm
                totalPrice={totalPrice}
                onSubmit={handleCheckoutSubmit}
              />

              <OrderSummaryCard
                cartItems={cartItems}
                totalPrice={totalPrice}
              />
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default CheckoutPage

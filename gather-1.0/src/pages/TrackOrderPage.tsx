import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import OrderLookupForm from '../components/order/OrderLookupForm'
import OrderNotFoundState from '../components/order/OrderNotFoundState'
import OrderDetailsCard from '../components/order/OrderDetailsCard'
import OrderProgressTimeline from '../components/order/OrderProgressTimeline'
import TrackingSummaryCard from '../components/order/TrackingSummaryCard'
import { getTrackedOrders } from '../data/tracking'
import { eventInfo, vendorName } from '../data/menu'
import StickyHeader from '../components/order/StickyHeader'

function TrackOrderPage() {
  const [searchParams] = useSearchParams()
  const initialReference = searchParams.get('reference') ?? ''
  const [searchedReference, setSearchedReference] = useState(initialReference)
  const trackedOrders = getTrackedOrders()
  const sampleReferences = trackedOrders
    .map((order) => order.reference)
    .filter((reference, index, array) => array.indexOf(reference) === index)
    .slice(0, 3)

  const matchedOrder = useMemo(
    () =>
      trackedOrders.find(
        (order) =>
          order.reference.toLowerCase() === searchedReference.trim().toLowerCase(),
      ),
    [searchedReference, trackedOrders],
  )

  const hasSearched = searchedReference.trim().length > 0

  return (
    <main className="min-h-screen bg-[#f6f7f8] pt-20 sm:pt-24">
      <StickyHeader
        brandName={
          <div className="flex items-center gap-2 normal-case tracking-normal">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 shrink-0 text-red-600"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
              />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span className="text-sm font-semibold text-red-600">Gather</span>
            <span className="text-sm font-medium text-slate-500">
              by Patatte
            </span>
          </div>
        }
        eventTitle={eventInfo.title}
        subtitle={
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 shrink-0 text-slate-400"
            >
              <path
                d="M10 17s4.5-4.3 4.5-8a4.5 4.5 0 1 0-9 0c0 3.7 4.5 8 4.5 8Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 10.5a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{vendorName}</span>
          </div>
        }
        containerClassName="max-w-[1280px]"
        buttonClassName="text-base"
      />

      <section className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-12">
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
                Track Your Order
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-500">
                Enter your Order Reference to view the status
              </p>
            </div>
          </div>

          <OrderLookupForm
            defaultValue={initialReference}
            onSearch={setSearchedReference}
            sampleReferences={sampleReferences}
          />

          {hasSearched ? (
            matchedOrder ? (
              <div className="space-y-6">
                <TrackingSummaryCard order={matchedOrder} />
                <OrderProgressTimeline steps={matchedOrder.progressSteps} />
                <OrderDetailsCard order={matchedOrder} />
              </div>
            ) : (
              <OrderNotFoundState reference={searchedReference.trim()} />
            )
          ) : (
            <div className="rounded-2xl border border-gray-200/80 bg-white p-8 text-center text-sm text-slate-500 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
              Search for an order reference to view its current status and items.
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default TrackOrderPage

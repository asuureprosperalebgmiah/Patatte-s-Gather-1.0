import { Link, useSearchParams } from 'react-router-dom'
import StickyHeader from '../components/order/StickyHeader'
import { getTrackedOrders } from '../data/tracking'
import { eventInfo } from '../data/menu'

function SuccessPage() {
  const [searchParams] = useSearchParams()
  const reference = searchParams.get('reference') ?? 'Pending reference'
  const order = getTrackedOrders().find(
    (trackedOrder) => trackedOrder.reference === reference,
  )

  const handleDownloadReceipt = () => {
    window.print()
  }

  const handleEmailReceipt = () => {
    const subject = encodeURIComponent(`Order Receipt ${reference}`)
    const body = encodeURIComponent(
      [
        'Hello,',
        '',
        `Here is your receipt for order ${reference}.`,
        '',
        order
          ? `Total: ₵${order.total.toFixed(2)}`
          : 'Thank you for your order.',
      ].join('\n'),
    )

    window.open(`mailto:?subject=${subject}&body=${body}`, '_self')
  }

  return (
    <main className="min-h-screen bg-[#f6f7f8] pt-20 sm:pt-24">
      <StickyHeader
        eventTitle={eventInfo.title}
        subtitle="Powered by Patatte"
        titleClassName="font-bold leading-[1.2] !text-[#df0a0a] sm:text-[30px] sm:leading-[1.2]"
        containerClassName="max-w-[1280px]"
        layoutClassName="min-h-[122px] items-center py-7 sm:min-h-[126px] sm:py-7"
        subtitleClassName="mt-2"
        truncateTitle={false}
      />

      <section className="mx-auto w-full max-w-[760px] px-5 py-10 sm:px-6 sm:py-12">
        <div className="space-y-8">
          <div className="text-center">
            <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 shadow-[0_10px_30px_rgba(16,185,129,0.16)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-9 w-9 text-emerald-600"
              >
                <path
                  d="m5 12 4.2 4.2L19 6.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Order Confirmed!
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-500">
              Thank you for your order. We&apos;ll have it ready soon.
            </p>
          </div>

          <section className="rounded-[28px] bg-[#ef0000] px-6 py-8 text-center text-white shadow-[0_18px_40px_rgba(239,0,0,0.22)] sm:px-8 sm:py-9">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-red-100">
              Order Reference
            </p>
            <h2 className="mt-4 text-[2.35rem] font-semibold tracking-[0.08em] sm:text-[2.85rem]">
              {reference}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-red-50">
              Keep this reference number to track your order
            </p>
          </section>

          <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.08)] sm:p-8">
            <h2 className="text-[1.55rem] font-semibold tracking-tight text-slate-950">
              Order Details
            </h2>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Customer Information
                </h3>
                <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                  <p>{order?.customer.name ?? 'Customer name unavailable'}</p>
                  <p>{order?.customer.phone ?? 'Phone unavailable'}</p>
                  <p className="sm:col-span-2">
                    {order?.customer.email ?? 'Email unavailable'}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Items Ordered
                </h3>
                <div className="mt-4 space-y-4">
                  {order?.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-6 text-sm"
                    >
                      <p className="min-w-0 text-slate-700">
                        {item.quantity}x {item.name}
                      </p>
                      <p className="whitespace-nowrap font-semibold text-slate-950">
                        ₵{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  )) ?? (
                    <p className="text-sm text-slate-500">
                      Order items unavailable.
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-600">Total Amount</span>
                  <span className="text-lg font-semibold text-[#ef0000]">
                    ₵{order?.total.toFixed(2) ?? '0.00'}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-600">
                    Payment Reference
                  </span>
                  <span className="font-semibold tracking-[0.08em] text-slate-950">
                    {reference}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <div className="space-y-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Link
                to={`/track?reference=${encodeURIComponent(reference)}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#ef0000] px-6 text-base font-semibold text-white transition hover:bg-[#d90000] focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    d="M9.16667 18.1083C9.42003 18.2546 9.70744 18.3316 10 18.3316C10.2926 18.3316 10.58 18.2546 10.8333 18.1083L16.6667 14.775C16.9198 14.6289 17.13 14.4187 17.2763 14.1657C17.4225 13.9127 17.4997 13.6256 17.5 13.3333V6.66667C17.4997 6.3744 17.4225 6.08734 17.2763 5.8343C17.13 5.58126 16.9198 5.37114 16.6667 5.225L10.8333 1.89167C10.58 1.74539 10.2926 1.66838 10 1.66838C9.70744 1.66838 9.42003 1.74539 9.16667 1.89167L3.33333 5.225C3.08022 5.37114 2.86998 5.58126 2.72372 5.8343C2.57745 6.08734 2.5003 6.3744 2.5 6.66667V13.3333C2.5003 13.6256 2.57745 13.9127 2.72372 14.1657C2.86998 14.4187 3.08022 14.6289 3.33333 14.775L9.16667 18.1083Z"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                  <path
                    d="M10 18.3333V10"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                  <path
                    d="M2.74167 5.83333L10 10L17.2583 5.83333"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                  <path
                    d="M6.25 3.55833L13.75 7.85"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                </svg>
                Track Order
              </Link>
              <Link
                to="/menu"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#ef0000] bg-white px-6 text-base font-semibold text-[#ef0000] transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200 focus:ring-offset-2"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    d="M5 1.66667L2.5 5V16.6667C2.5 17.1087 2.67559 17.5326 2.98816 17.8452C3.30072 18.1577 3.72464 18.3333 4.16667 18.3333H15.8333C16.2754 18.3333 16.6993 18.1577 17.0118 17.8452C17.3244 17.5326 17.5 17.1087 17.5 16.6667V5L15 1.66667H5Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                  <path
                    d="M2.5 5H17.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                  <path
                    d="M13.3333 8.33333C13.3333 9.21739 12.9821 10.0652 12.357 10.6904C11.7319 11.3155 10.8841 11.6667 10 11.6667C9.11595 11.6667 8.2681 11.3155 7.64298 10.6904C7.01786 10.0652 6.66667 9.21739 6.66667 8.33333"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.66667"
                  />
                </svg>
                Place Another Order
              </Link>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-6 text-sm font-medium text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-200"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    d="M14 10V12.6667C14 13.0203 13.8595 13.3594 13.6095 13.6095C13.3594 13.8595 13.0203 14 12.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V10"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M4.66667 6.66667L8 10L11.3333 6.66667"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M8 10V2"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                </svg>
                Download Receipt
              </button>
              <button
                type="button"
                onClick={handleEmailReceipt}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-6 text-sm font-medium text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-200"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    d="M13.3333 2.66667H2.66667C1.93029 2.66667 1.33333 3.26362 1.33333 4V12C1.33333 12.7364 1.93029 13.3333 2.66667 13.3333H13.3333C14.0697 13.3333 14.6667 12.7364 14.6667 12V4C14.6667 3.26362 14.0697 2.66667 13.3333 2.66667Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M14.6667 4.66667L8.68667 8.46667C8.48085 8.59562 8.24288 8.66401 8 8.66401C7.75712 8.66401 7.51915 8.59562 7.31333 8.46667L1.33333 4.66667"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                </svg>
                Email Receipt
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default SuccessPage

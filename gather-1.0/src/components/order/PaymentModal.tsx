import { useEffect, useState } from 'react'

type PaymentMethod = 'mobile-money' | 'card'
type NetworkOption = 'mtn' | 'telecel' | 'airteltigo'

type PaymentModalProps = {
  isOpen: boolean
  totalAmount: number
  onClose: () => void
  onConfirmPayment: () => void
}

const inputClassName =
  'h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'

function PaymentModal({
  isOpen,
  totalAmount,
  onClose,
  onConfirmPayment,
}: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('mobile-money')
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkOption>('mtn')
  const [mobileMoneyNumber, setMobileMoneyNumber] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[3px] sm:p-6">
      <div className="w-full max-w-lg overflow-hidden rounded-[24px] bg-white shadow-[0_28px_90px_rgba(15,23,42,0.28)]">
        <div className="relative bg-[#ef0000] px-6 pb-6 pt-5 text-white sm:px-7">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment modal"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="m5 5 10 10M15 5 5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="pr-12">
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/12 px-3 py-1 text-xs font-medium tracking-wide text-white/95">
              <span className="inline-flex h-2 w-2 rounded-full bg-white" />
              Secured by Paystack
            </div>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-red-100">
              Total Amount
            </p>
            <p className="mt-2 text-[2rem] font-semibold tracking-tight">
              ₵{totalAmount.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="px-6 pb-6 pt-5 sm:px-7">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setPaymentMethod('mobile-money')}
              className={`inline-flex items-center justify-center rounded-[10px] px-4 py-2.5 text-sm font-medium transition ${
                paymentMethod === 'mobile-money'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Mobile Money
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              className={`inline-flex items-center justify-center rounded-[10px] px-4 py-2.5 text-sm font-medium transition ${
                paymentMethod === 'card'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Card
            </button>
          </div>

          {paymentMethod === 'mobile-money' ? (
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-sm font-medium text-slate-800">Network</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    ['mtn', 'MTN'],
                    ['telecel', 'Telecel'],
                    ['airteltigo', 'AirtelTigo'],
                  ].map(([value, label]) => {
                    const isSelected = selectedNetwork === value

                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() =>
                          setSelectedNetwork(value as NetworkOption)
                        }
                        className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                          isSelected
                            ? 'border-red-200 bg-red-50 text-red-700'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-800">
                  Mobile Money Number
                </span>
                <input
                  type="tel"
                  value={mobileMoneyNumber}
                  onChange={(event) => setMobileMoneyNumber(event.target.value)}
                  className={inputClassName}
                  placeholder="+233 24 123 4567"
                />
              </label>

              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-500">
                You will receive a prompt on your phone to approve this
                payment.
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-800">
                  Card Number
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(event) => setCardNumber(event.target.value)}
                  className={inputClassName}
                  placeholder="1234 5678 9012 3456"
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-800">
                    Expiry Date
                  </span>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(event) => setExpiryDate(event.target.value)}
                    className={inputClassName}
                    placeholder="MM/YY"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-800">
                    CVV
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cvv}
                    onChange={(event) => setCvv(event.target.value)}
                    className={inputClassName}
                    placeholder="123"
                  />
                </label>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onConfirmPayment}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#ef0000] px-6 text-base font-semibold text-white transition hover:bg-[#d90000] focus:outline-none focus:ring-4 focus:ring-red-100"
          >
            Pay ₵{totalAmount.toFixed(2)}
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span>Secured by Paystack</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentModal

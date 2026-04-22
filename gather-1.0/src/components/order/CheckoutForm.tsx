import { useState, type ChangeEvent, type FormEvent } from 'react'
import PaymentModal from './PaymentModal'
import type { CheckoutFormValues } from '../../types/tracking'

const initialFormValues: CheckoutFormValues = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
}

type CheckoutFormErrors = Partial<Record<keyof CheckoutFormValues, string>>

type CheckoutFormProps = {
  totalPrice: number
  onSubmit: (values: CheckoutFormValues) => void
}

function CheckoutForm({ totalPrice, onSubmit }: CheckoutFormProps) {
  const [formValues, setFormValues] =
    useState<CheckoutFormValues>(initialFormValues)
  const [errors, setErrors] = useState<CheckoutFormErrors>({})
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: CheckoutFormErrors = {}

    if (!formValues.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    }

    if (!formValues.phone.trim()) {
      nextErrors.phone = 'Phone is required.'
    }

    if (!formValues.email.trim()) {
      nextErrors.email = 'Email is required.'
    }

    if (!formValues.address.trim()) {
      nextErrors.address = 'Address is required.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsPaymentModalOpen(true)
  }

  const handlePaymentConfirm = () => {
    setIsPaymentModalOpen(false)

    onSubmit({
      fullName: formValues.fullName.trim(),
      phone: formValues.phone.trim(),
      email: formValues.email.trim(),
      address: formValues.address.trim(),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-8 shadow-[0_10px_26px_rgba(15,23,42,0.08)] sm:p-10"
    >
      <div className="space-y-5">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 text-slate-400"
            >
              <path
                d="M10 10a3 3 0 1 0 0-6a3 3 0 0 0 0 6Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4.5 16a5.5 5.5 0 0 1 11 0"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Full name
          </span>
          <input
            type="text"
            name="fullName"
            value={formValues.fullName}
            onChange={handleChange}
            className="h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            placeholder="Alex Johnson"
          />
          {errors.fullName ? (
            <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 text-slate-400"
            >
              <path
                d="M6.5 3.5h2l1 2.5l-1.5 1.5a10 10 0 0 0 4.5 4.5L14 10.5l2.5 1v2A1.5 1.5 0 0 1 15 15A11.5 11.5 0 0 1 5 5A1.5 1.5 0 0 1 6.5 3.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Phone
          </span>
          <input
            type="tel"
            name="phone"
            value={formValues.phone}
            onChange={handleChange}
            className="h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            placeholder="+44 7700 900123"
          />
          {errors.phone ? (
            <p className="mt-2 text-sm text-red-600">{errors.phone}</p>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 text-slate-400"
            >
              <path
                d="M3.5 5.5h13v9h-13v-9Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m4.5 6.5 5.5 4 5.5-4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Email
          </span>
          <input
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            className="h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            placeholder="alex@example.com"
          />
          {errors.email ? (
            <p className="mt-2 text-sm text-red-600">{errors.email}</p>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 text-slate-400"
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
            Address
          </span>
          <textarea
            name="address"
            value={formValues.address}
            onChange={handleChange}
            rows={1}
            className="h-14 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            placeholder="123 Event Street, London"
          />
          {errors.address ? (
            <p className="mt-2 text-sm text-red-600">{errors.address}</p>
          ) : null}
        </label>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex h-14 w-full items-center justify-center rounded-xl bg-[#ef0000] px-6 text-base font-semibold text-white transition hover:bg-[#d90000] focus:outline-none focus:ring-4 focus:ring-red-100"
      >
        Proceed to Payment
      </button>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        totalAmount={totalPrice}
        onClose={() => setIsPaymentModalOpen(false)}
        onConfirmPayment={handlePaymentConfirm}
      />
    </form>
  )
}

export default CheckoutForm

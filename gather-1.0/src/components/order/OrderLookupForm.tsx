import { useState, type FormEvent } from 'react'

type OrderLookupFormProps = {
  defaultValue?: string
  onSearch: (reference: string) => void
  sampleReferences?: string[]
}

function OrderLookupForm({
  defaultValue = '',
  onSearch,
  sampleReferences = [],
}: OrderLookupFormProps) {
  const [reference, setReference] = useState(defaultValue)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(reference)
  }

  const handleSampleClick = (value: string) => {
    setReference(value)
    onSearch(value)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.05)] sm:p-8"
    >
      <div>
        <label
          htmlFor="order-reference"
          className="text-sm font-medium text-slate-700"
        >
          Order Reference
        </label>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="order-reference"
          type="text"
          value={reference}
          onChange={(event) => setReference(event.target.value)}
          placeholder="Example: K3M8L1"
          className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
        />
        <button
          type="submit"
          className="inline-flex h-14 items-center justify-center rounded-xl bg-[#ef0000] px-6 text-lg font-semibold text-white transition hover:bg-[#d90000] focus:outline-none focus:ring-4 focus:ring-red-100"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="mr-2 h-[18px] w-[18px] shrink-0"
          >
            <path
              d="M8.5 3.75a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="m12.2 12.2 3.05 3.05"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Search
        </button>
      </div>

      {sampleReferences.length > 0 ? (
        <div className="mt-5 space-y-3">
          <p className="text-sm text-slate-500">Try these sample references:</p>
          <div className="flex flex-wrap gap-2.5">
            {sampleReferences.map((sampleReference) => (
              <button
                key={sampleReference}
                type="button"
                onClick={() => handleSampleClick(sampleReference)}
                className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                {sampleReference}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </form>
  )
}

export default OrderLookupForm

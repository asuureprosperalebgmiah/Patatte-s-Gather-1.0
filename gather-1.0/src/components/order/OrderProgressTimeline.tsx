import type { TrackingStep } from '../../types/tracking'

type OrderProgressTimelineProps = {
  steps: TrackingStep[]
}

function OrderProgressTimeline({ steps }: OrderProgressTimelineProps) {
  return (
    <section className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <div>
        <h3 className="text-2xl font-semibold text-slate-900">Order Progress</h3>
        <p className="mt-2 text-sm text-slate-500">
          Follow each step of your catering order from confirmation to delivery.
        </p>
      </div>

      <div className="mt-6 space-y-0">
        {steps.map((step, index) => {
          const isCompleted = step.state === 'completed'
          const isCurrent = step.state === 'current'

          return (
            <div key={step.id} className="flex gap-4">
              <div className="flex w-6 flex-col items-center">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    isCompleted
                      ? 'border-red-600 bg-red-600 text-white'
                      : isCurrent
                        ? 'border-red-600 bg-white text-red-600'
                        : 'border-slate-200 bg-white text-slate-300'
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-3.5 w-3.5"
                    >
                      <path
                        d="m5 10 3 3 7-7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <div
                      className={`h-2.5 w-2.5 rounded-full ${
                        isCurrent ? 'bg-red-600' : 'bg-slate-200'
                      }`}
                    />
                  )}
                </div>

                {index < steps.length - 1 ? (
                  <div
                    className={`mt-1 w-px flex-1 ${
                      isCompleted ? 'bg-red-300' : 'bg-slate-200'
                    }`}
                  />
                ) : null}
              </div>

              <div className="pb-8">
                <p
                  className={`text-base font-medium ${
                    isCurrent || isCompleted ? 'text-slate-900' : 'text-slate-500'
                  }`}
                >
                  {step.label}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {step.state === 'pending'
                    ? 'Pending'
                    : step.time ?? (isCurrent ? 'Current step' : 'Completed')}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default OrderProgressTimeline

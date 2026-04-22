import type { EventInfo } from '../../types/menu'

type EventHeaderProps = {
  event: EventInfo
  vendorName: string
  menuTitle: string
  menuDescription: string
}

function EventHeader({
  event,
  vendorName,
  menuTitle,
  menuDescription,
}: EventHeaderProps) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
        {vendorName}
      </p>
      <h2 className="mt-3 text-2xl font-bold text-gray-900">{event.title}</h2>
      <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-600">
        <span>{event.date}</span>
        <span>{event.guestCount} guests</span>
        <span>{event.location}</span>
      </div>
      <div className="mt-6 rounded-xl bg-gray-50 p-4">
        <h3 className="text-lg font-semibold text-gray-900">{menuTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-gray-600">{menuDescription}</p>
      </div>
    </section>
  )
}

export default EventHeader

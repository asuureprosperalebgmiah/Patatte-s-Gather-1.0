import { useEffect, useState, type ReactNode } from 'react'
import TrackOrderButton from '../ui/TrackOrderButton'

type StickyHeaderProps = {
  brandName?: ReactNode
  eventTitle: string
  subtitle: ReactNode
  trackOrderIconVariant?: 'search' | 'cart'
  titleClassName?: string
  containerClassName?: string
  subtitleClassName?: string
  buttonClassName?: string
  layoutClassName?: string
  truncateTitle?: boolean
}

function StickyHeader({
  brandName,
  eventTitle,
  subtitle,
  trackOrderIconVariant = 'search',
  titleClassName,
  containerClassName,
  subtitleClassName,
  buttonClassName,
  layoutClassName,
  truncateTitle = true,
}: StickyHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScrolledState = () => {
      setIsScrolled(window.scrollY > 8)
    }

    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateScrolledState)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-gray-200/90 bg-white transition-shadow duration-200 ${
        isScrolled ? 'shadow-[0_6px_18px_rgba(15,23,42,0.06)]' : 'shadow-none'
      }`}
    >
      <div
        className={`mx-auto flex min-h-[112px] w-full items-center justify-between gap-6 px-4 py-5 sm:min-h-[126px] sm:px-6 sm:py-6 lg:px-8 ${
          containerClassName ?? 'max-w-[1180px]'
        } ${layoutClassName ?? ''}`}
      >
        <div className="min-w-0">
          {brandName ? (
            <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-red-600 sm:text-xs">
              {brandName}
            </div>
          ) : null}
          <h1
            className={`${truncateTitle ? 'truncate' : ''} text-base font-semibold text-gray-900 sm:text-[22px] sm:leading-7 ${
              titleClassName ?? ''
            }`}
          >
            {eventTitle}
          </h1>
          <div className={`mt-3 text-sm text-gray-500 ${subtitleClassName ?? ''}`}>
            {subtitle}
          </div>
        </div>

        <TrackOrderButton
          to="/track"
          className={`shrink-0 self-center ${buttonClassName ?? ''}`}
          iconVariant={trackOrderIconVariant}
        />
      </div>
    </header>
  )
}

export default StickyHeader

import type { MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'

type TrackOrderIconVariant = 'search' | 'cart'

type TrackOrderButtonProps = {
  className?: string
  iconVariant?: TrackOrderIconVariant
  onClick?: MouseEventHandler<HTMLButtonElement>
  to?: string
  type?: 'button' | 'submit' | 'reset'
}

function getTrackOrderButtonClassName(className?: string) {
  return [
    'inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#ef0000] px-5 text-sm font-semibold text-white transition hover:bg-[#d90000] focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-white',
    className,
  ]
    .filter(Boolean)
    .join(' ')
}

function TrackOrderButton({
  className,
  iconVariant = 'search',
  onClick,
  to,
  type = 'button',
}: TrackOrderButtonProps) {
  const icon =
    iconVariant === 'cart' ? (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="h-[18px] w-[18px] shrink-0"
      >
        <path
          d="M3.75 4.75h1.4l1.05 6.05h7.55l1.4-4.55H6.6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 14.75a.75.75 0 1 1 0 1.5a.75.75 0 0 1 0-1.5Z"
          fill="currentColor"
        />
        <path
          d="M13 14.75a.75.75 0 1 1 0 1.5a.75.75 0 0 1 0-1.5Z"
          fill="currentColor"
        />
      </svg>
    ) : (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="h-[18px] w-[18px] shrink-0"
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
    )

  const content = (
    <>
      {icon}
      <span>Track Order</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={getTrackOrderButtonClassName(className)}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={getTrackOrderButtonClassName(className)}
    >
      {content}
    </button>
  )
}

export default TrackOrderButton

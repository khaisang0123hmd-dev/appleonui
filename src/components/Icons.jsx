import React from 'react'

export function RidgePicture({ variant = 'welcome', className = '' }) {
  if (variant === 'card') {
    return (
      <svg
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <defs>
          <linearGradient id="sky-card" x1="36" y1="0" x2="36" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#BFE3D6" />
            <stop offset="1" stopColor="#F8ECD4" />
          </linearGradient>
          <clipPath id="clip-card">
            <rect width="72" height="72" rx="14" />
          </clipPath>
        </defs>
        <g clipPath="url(#clip-card)">
          <rect width="72" height="72" fill="url(#sky-card)" />
          <circle cx="56.88" cy="18" r="7.92" fill="#F2A541" />
          <path
            transform="translate(0 23.04)"
            d="M0 21.6L14.4 5.76L27.36 17.28L41.76 0L57.6 18.72L72 10.08L72 48.96L0 48.96L0 21.6Z"
            fill="#6FB09B"
          />
          <path
            transform="translate(0 41.76)"
            d="M0 18.72L14.4 4.32L27.36 14.4L41.76 0L57.6 17.28L72 8.64L72 30.24L0 30.24L0 18.72Z"
            fill="#1F6F5C"
          />
        </g>
      </svg>
    )
  }

  if (variant === 'trail') {
    return (
      <svg
        width="390"
        height="300"
        viewBox="0 0 390 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sky-trail" x1="195" y1="0" x2="195" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#BFE3D6" />
            <stop offset="1" stopColor="#F8ECD4" />
          </linearGradient>
        </defs>
        <rect width="390" height="300" fill="url(#sky-trail)" />
        <circle cx="298.2" cy="75" r="33" fill="#F2A541" />
        <path
          transform="translate(0 96)"
          d="M0 90L78 24L148.2 72L226.2 0L312 78L390 42L390 204L0 204L0 90Z"
          fill="#6FB09B"
        />
        <path
          transform="translate(0 174)"
          d="M0 78L78 18L148.2 60L226.2 0L312 72L390 36L390 126L0 126L0 78Z"
          fill="#1F6F5C"
        />
      </svg>
    )
  }

  return (
    <svg
      width="390"
      height="440"
      viewBox="0 0 390 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky-welcome" x1="195" y1="0" x2="195" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#BFE3D6" />
          <stop offset="1" stopColor="#F8ECD4" />
        </linearGradient>
      </defs>
      <rect width="390" height="440" fill="url(#sky-welcome)" />
      <circle cx="308.1" cy="104.5" r="42.9" fill="#F2A541" />
      <path
        transform="translate(0 140.8)"
        d="M0 132L78 35.2L148.2 105.6L226.2 0L312 114.4L390 61.6L390 299.2L0 299.2L0 132Z"
        fill="#6FB09B"
      />
      <path
        transform="translate(0 255.2)"
        d="M0 114.4L78 26.4L148.2 88L226.2 0L312 105.6L390 52.8L390 184.8L0 184.8L0 114.4Z"
        fill="#1F6F5C"
      />
    </svg>
  )
}

export function SearchIcon({ className = '' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
      <path
        transform="translate(4.167 4.167)"
        d="M8.75 8.75L12.5 12.5M0 5C0 7.761 2.239 10 5 10C7.761 10 10 7.761 10 5C10 2.239 7.761 0 5 0C2.239 0 0 2.239 0 5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ChevronRightIcon({ size = 20, className = '' }) {
  if (size === 16) {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className}>
        <path
          transform="translate(6 4)"
          d="M0 0L4 4L0 8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
      <path
        transform="translate(7.5 5)"
        d="M0 0L5 5L0 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowLeftIcon({ className = '' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
      <path
        transform="translate(4.167 5)"
        d="M11.667 5L0 5M5 0L0 5L5 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PinIcon({ className = '' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className}>
      <path
        transform="translate(3.333 2)"
        d="M4.667 12C2.667 10 0 7.333 0 4.667C0 2 2 0 4.667 0C7.333 0 9.333 2 9.333 4.667C9.333 7.333 6.667 10 4.667 12ZM3 4.667C3 5.587 3.746 6.333 4.667 6.333C5.587 6.333 6.333 5.587 6.333 4.667C6.333 3.746 5.587 3 4.667 3C3.746 3 3 3.746 3 4.667Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MountainIcon({ className = '' }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        transform="translate(3 7)"
        d="M0 12L6 0L10 7L13 3L18 12L0 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BookmarkIcon({ size = 24, className = '' }) {
  if (size === 20) {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
        <path
          transform="translate(5.833 3.333)"
          d="M0 0L8.333 0L8.333 13.333L4.167 10L0 13.333L0 0Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        transform="translate(7 4)"
        d="M0 0L10 0L10 16L5 12L0 16L0 0Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ChartIcon({ className = '' }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        transform="translate(4 6)"
        d="M0 14L16 14M3 14L3 6M8 14L8 0M13 14L13 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function UserIcon({ className = '' }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        transform="translate(4 4)"
        d="M0 16C0 12.5 3.5 10.5 8 10.5C12.5 10.5 16 12.5 16 16M4 4C4 6.209 5.791 8 8 8C10.209 8 12 6.209 12 4C12 1.791 10.209 0 8 0C5.791 0 4 1.791 4 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DownloadIcon({ className = '' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
      <path
        transform="translate(4.167 3.333)"
        d="M5.833 0L5.833 9.167M1.667 5.417L5.833 9.583L10 5.417M0 13.333L11.667 13.333"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BellIcon({ className = '' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
      <path
        transform="translate(3.333 4.167)"
        d="M1.667 10L1.667 5C1.667 2.083 3.75 0 6.667 0C9.583 0 11.667 2.083 11.667 5L11.667 10M0 10L13.333 10M5.417 12.5L7.917 12.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SlidersIcon({ className = '' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
      <path
        transform="translate(3.333 4.167)"
        d="M0 1.667L5 1.667M8.333 1.667L13.333 1.667M0 10L3.333 10M6.667 10L13.333 10M5 1.667C5 2.587 5.746 3.333 6.667 3.333C7.587 3.333 8.333 2.587 8.333 1.667C8.333 0.746 7.587 0 6.667 0C5.746 0 5 0.746 5 1.667ZM3.333 10C3.333 10.92 4.08 11.667 5 11.667C5.92 11.667 6.667 10.92 6.667 10C6.667 9.08 5.92 8.333 5 8.333C4.08 8.333 3.333 9.08 3.333 10Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Lock({ className = 'lock' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <rect x="4" y="10" width="16" height="12" rx="2" fill="currentColor" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <path d="M16 2.5c3.4 4 5 6.700 5 9.300a5 5 0 0 1-10 0c0-2.600 1.600-5.300 5-9.300Z" fill="#E39A1C" />
      <path d="M2.500 17.500h27c0 6.600-5.800 11.500-13.500 11.500S2.500 24.100 2.500 17.500Z" fill="currentColor" />
    </svg>
  )
}

import { useId } from 'react'

// A toran: the string of marigolds and mango leaves hung over Indian
// doorways to welcome guests. Decorative only.
export function Toran({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} aria-hidden focusable="false" preserveAspectRatio="none">
      <defs>
        <pattern id={`toran-${id}`} width="36" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 2.5 Q9 5.5 18 2.5 T36 2.5" fill="none" stroke="#0A5C42" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="9" y1="4" x2="9" y2="6" stroke="#0A5C42" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="9" cy="10" r="4.5" fill="#E8A020" />
          <circle cx="9" cy="10" r="4.5" fill="none" stroke="#C97F0E" strokeWidth="1" strokeDasharray="1.6 1.2" />
          <circle cx="9" cy="10" r="1.6" fill="#C97F0E" />
          <path d="M27 2.8 C30.2 6.5 30.2 11 27 15.5 C23.8 11 23.8 6.5 27 2.8Z" fill="#0A5C42" fillOpacity="0.85" />
          <path d="M27 4.5 V13.5" stroke="#E6F2ED" strokeOpacity="0.7" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#toran-${id})`} />
    </svg>
  )
}

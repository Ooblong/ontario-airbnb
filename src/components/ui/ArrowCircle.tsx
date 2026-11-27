type Props = {
  /** Circle colour + arrow colour as Tailwind classes. */
  tone?: 'moss' | 'mist'
  className?: string
}

/**
 * The reference's 24px circle with a ↗ arrow. Rotates to → when its parent
 * `.group` is hovered or focused.
 */
export function ArrowCircle({ tone = 'moss', className = '' }: Props) {
  const circle = tone === 'moss' ? 'fill-moss' : 'fill-mist'
  const arrow = tone === 'moss' ? 'fill-mist' : 'fill-forest'
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="12" className={circle} />
      <g className="origin-center [transform-box:fill-box] transition-transform duration-500 ease-(--ease-soft) group-hover:rotate-45 group-focus-visible:rotate-45">
        <path
          d="M 0.805 8 L 0 7.204 L 6.075 1.197 L 0.729 1.126 L 0.744 0 L 8 0.096 L 8 7.189 L 6.861 7.189 L 6.861 2.011 Z"
          transform="translate(8 8)"
          className={arrow}
        />
      </g>
    </svg>
  )
}

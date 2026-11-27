import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string }

/** The reference's small uppercase pill label ("ESCAPE. BREATHE. BELONG."). */
export function TagPill({ children, className = '' }: Props) {
  return (
    <p
      className={`self-start rounded-[44px] border border-lichen/25 bg-white/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] whitespace-nowrap text-lichen uppercase backdrop-blur-[2px] ${className}`}
    >
      {children}
    </p>
  )
}

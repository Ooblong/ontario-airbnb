import { bookCta } from '../../content/navigation'
import { ArrowCircle } from './ArrowCircle'

type Props = { onClick?: () => void; className?: string }

/** Reference "Book a stay" pill: mist background, forest text, moss arrow circle. */
export function BookStayButton({ onClick, className = '' }: Props) {
  return (
    <a
      href={bookCta.href}
      onClick={(e) => {
        if (!onClick) return
        e.preventDefault()
        onClick()
      }}
      className={`group inline-flex h-10 items-center gap-2 rounded-[40px] bg-mist py-2 pr-2 pl-4 text-[14px] leading-[1.2] font-light text-forest transition-colors duration-300 hover:bg-white ${className}`}
    >
      {bookCta.label}
      <ArrowCircle />
    </a>
  )
}

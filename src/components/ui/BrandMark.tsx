import { brand } from '../../content/property'

type Props = { className?: string }

/**
 * Wordmark placeholder. Renders `brand.logoSrc` if set, otherwise the
 * placeholder brand name in the reference's wordmark face (DM Serif Display).
 */
export function BrandMark({ className = '' }: Props) {
  if (brand.logoSrc) {
    return <img src={brand.logoSrc} alt={brand.name} className={`h-[25px] w-auto ${className}`} />
  }
  return (
    <span
      className={`font-display text-[32px] leading-none tracking-[-0.02em] whitespace-nowrap ${className}`}
      data-placeholder={brand.isPlaceholder || undefined}
    >
      {brand.name}
    </span>
  )
}

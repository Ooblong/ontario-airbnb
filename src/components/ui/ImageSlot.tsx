import type { ImageAsset } from '../../content/images'

type Props = {
  asset: ImageAsset
  className?: string
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean
  /** Where the placeholder label sits. */
  labelPosition?: 'center' | 'top-right'
  /** `sizes` attribute for responsive images. */
  sizes?: string
}

/**
 * Renders a real photo when `asset.src` is set, otherwise a clearly labelled
 * placeholder that keeps the same box, so the layout never shifts.
 */
export function ImageSlot({ asset, className = '', priority = false, labelPosition = 'center', sizes = '100vw' }: Props) {
  if (asset.src) {
    return (
      <img
        src={asset.src}
        srcSet={asset.srcSet?.map(([path, w]) => `${path} ${w}w`).join(', ')}
        sizes={asset.srcSet ? sizes : undefined}
        alt={asset.alt}
        style={asset.focus ? { objectPosition: asset.focus } : undefined}
        className={`h-full w-full object-cover ${className}`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    )
  }

  const pos =
    labelPosition === 'top-right'
      ? 'items-start justify-end pt-[84px] tablet:pt-32'
      : 'items-center justify-center'

  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${asset.brief}`}
      className={`relative flex h-full w-full bg-[#3f4a3c] ${pos} ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, rgba(238,241,237,0.035) 0 1px, transparent 1px 22px), radial-gradient(120% 80% at 30% 20%, #56644f 0%, #3a4537 55%, #2b3329 100%)',
      }}
    >
      <div className="container-content flex justify-end">
        <div className="max-w-[260px] rounded-xl border border-dashed border-lichen/40 bg-forest/40 px-3 py-2 text-[11px] leading-[1.5] text-lichen backdrop-blur-[2px] tablet:max-w-[300px] tablet:px-4 tablet:py-3 tablet:text-[12px]">
          <p className="mb-1 font-medium tracking-[0.08em] uppercase">Photo placeholder</p>
          <p>{asset.brief}</p>
          <p className="mt-1 text-lichen/70">{asset.suggestedFile}</p>
        </div>
      </div>
    </div>
  )
}

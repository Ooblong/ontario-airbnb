import { useRef, type CSSProperties, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { images, placeholderReviewerAvatars, type ImageAsset } from '../../content/images'
import { reviewExcerpts, socialProof } from '../../content/property'
import { SCROLL_SPRING } from '../../lib/motion'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { AnimatedHeading } from '../hero/AnimatedHeading'
import { ImageSlot } from '../ui/ImageSlot'

type Excerpt = (typeof reviewExcerpts)[number]
type Slot = { left: number; top: number; from: number; to: number }
type PhotoSlot = Slot & {
  asset: ImageAsset
  w: number
  h: number
  scale: [number, number]
  /** Reference desktop behaviour: photos ride the page (not the pinned stage) at a steady speed
   *  over this slice of the section's scroll progress, then hold. */
  pageRange?: [number, number]
}

type Layout = {
  /** Total section height; the stage pins for (sectionH − stageH) px of scroll. */
  sectionH: number
  stageW: number
  stageH: number
  headingClass: string
  /** Break the heading onto two lines (desktop, phone). Tablet keeps it on one line like the reference. */
  headingBreak: boolean
  /** Quote slots in order: top-left, top-right, bottom-left, bottom-right. */
  quotes: Slot[]
  photos: PhotoSlot[]
  /** Space below the pinned stage inside the section (reference: 88px on desktop). */
  padBottom: number
  /** Scroll window the drift runs over. Default: whole time the section is on screen.
   *  Phone reference drifts while the section crosses the middle of the screen. */
  driftWindow?: 'onScreen' | 'centre'
}

/**
 * Positions measured from the reference at each breakpoint (stage coordinates).
 * `from`/`to` = vertical drift in px across the section's time on screen.
 */
const layouts: Record<'desktop' | 'tablet' | 'phone', Layout> = {
  desktop: {
    // Exact reference values (1440px): positions in the 1200 × 900 stage, drift and photo
    // growth derived from the reference transforms sampled across the scroll.
    sectionH: 1355,
    stageW: 1200,
    stageH: 900,
    padBottom: 88,
    headingClass: 'text-[80px] leading-[1.1] max-w-[653px]',
    headingBreak: true,
    quotes: [
      { left: 156, top: 195, from: 333, to: -84 },
      { left: 869, top: 159, from: 463, to: -304 },
      { left: 30, top: 653, from: 393, to: -374 },
      { left: 756, top: 726, from: 411, to: -401 },
    ],
    photos: [
      // Sampled from the reference at 1440px: each photo moves ~1.44px per px scrolled from
      // 400px before the section reaches the top until 900px after, growing to full size.
      { asset: images.quotesFirePit, left: 20, top: 0, w: 405, h: 277, from: 647, to: 89, scale: [0.6, 1], pageRange: [0.1774, 0.7982] },
      { asset: images.quotesClearing, left: 877, top: 0, w: 323, h: 221, from: 840, to: 242, scale: [0.7, 1], pageRange: [0.1774, 0.7982] },
    ],
  },
  tablet: {
    // Reference at 900px: stage pins with heading + quotes static; the two small photos sit in
    // the page (not the stage) and simply scroll past the pinned text.
    sectionH: 1197,
    stageW: 821,
    stageH: 816,
    padBottom: 88,
    headingClass: 'text-[64px] leading-[1.1] max-w-[653px] whitespace-nowrap',
    headingBreak: true,
    quotes: [
      { left: 64, top: 285, from: 0, to: 0 },
      { left: 570, top: 215, from: 0, to: 0 },
      { left: 0, top: 627, from: 0, to: 0 },
      { left: 456, top: 625, from: 0, to: 0 },
    ],
    photos: [
      { asset: images.quotesFirePit, left: 87, top: 471, w: 145, h: 99, from: 0, to: 0, scale: [1, 1], pageRange: [0, 1] },
      { asset: images.quotesClearing, left: 618, top: 364, w: 160, h: 110, from: 0, to: 0, scale: [1, 1], pageRange: [0, 1] },
    ],
  },
  phone: {
    // Reference at 375px: no pinning, no photos. Quotes drift up at different speeds while the
    // section crosses the middle of the screen (tops = resting positions before the drift).
    driftWindow: 'centre',
    sectionH: 900,
    stageW: 375,
    stageH: 900,
    padBottom: 0,
    headingClass: 'text-[64px] leading-[1.1] max-w-[327px] -translate-y-[44px]',
    headingBreak: true,
    quotes: [
      { left: 27, top: 223, from: 50, to: -40 },
      { left: 110, top: 118, from: 50, to: -120 },
      { left: 14, top: 541, from: 130, to: -50 },
      { left: 113, top: 679, from: 70, to: -70 },
    ],
    photos: [],
  },
}

const reviewerNames = reviewExcerpts.map((q) => q.name)
/** "Erini, Anna, Noah and Kimberley" */
const reviewerList = `${reviewerNames.slice(0, -1).join(', ')} and ${reviewerNames[reviewerNames.length - 1]}`

const headingParts =(lineBreak: boolean) => [{ text: 'Stays to' }, { text: 'remember', breakBefore: lineBreak }]

/**
 * Adapts the reference's "A lasting experience": a pinned stage with a centred
 * heading, short guest quotes and photos drifting past at different speeds.
 * Same composition at every size, using the reference's per-breakpoint layout.
 */
export function Quotes() {
  const isDesktop = useMediaQuery('(min-width: 75rem)')
  const isTablet = useMediaQuery('(min-width: 50rem)')
  const size = isDesktop ? 'desktop' : isTablet ? 'tablet' : 'phone'
  const layout = layouts[size]

  return (
    <section aria-labelledby="quotes-heading" className="bg-mist text-forest">
      <Stage key={size} layout={layout} />
    </section>
  )
}

function Stage({ layout }: { layout: Layout }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: layout.driftWindow === 'centre' ? ['start center', 'end center'] : ['start end', 'end start'],
  })
  const drift = (s: Slot) => ({ from: reduce ? 0 : s.from, to: reduce ? 0 : s.to })

  const pagePhotos = layout.photos.filter((p) => p.pageRange)
  const stagePhotos = layout.photos.filter((p) => !p.pageRange)
  const photo = (p: PhotoSlot) => (
    <Drift
      key={p.asset.src}
      progress={scrollYProgress}
      range={p.pageRange}
      {...drift(p)}
      scale={reduce ? undefined : p.scale}
      className="z-10 overflow-hidden rounded-2xl shadow-[20px_22px_26px_rgba(0,0,0,0.13)]"
      style={{ left: p.left, top: p.top, width: p.w, height: p.h }}
    >
      <ImageSlot asset={p.asset} sizes={`${p.w}px`} />
    </Drift>
  )

  return (
    <div ref={ref} className="relative" style={{ height: layout.sectionH, paddingBottom: layout.padBottom }}>
      {pagePhotos.length > 0 && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="relative mx-auto h-full w-full" style={{ maxWidth: layout.stageW }}>
            {pagePhotos.map(photo)}
          </div>
        </div>
      )}
      <div className="sticky top-0 z-10 overflow-hidden" style={{ height: layout.stageH }}>
        <div className="relative mx-auto h-full w-full" style={{ maxWidth: layout.stageW }}>
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6">
            <AnimatedHeading
              id="quotes-heading"
              as="h2"
              trigger="inView"
              delay={0}
              stagger={0.12}
              by="word"
              parts={headingParts(layout.headingBreak)}
              className={`text-center font-light tracking-[-0.04em] text-forest ${layout.headingClass}`}
            />
          </div>

          {stagePhotos.map(photo)}

          {reviewExcerpts.map((q, i) => {
            const s = layout.quotes[i]
            return (
              <Drift
                key={q.name}
                progress={scrollYProgress}
                {...drift(s)}
                className="z-20"
                // Phone / tablet layouts are measured at 375 / 821px; on narrower screens keep each
                // 251px quote inside the stage instead of letting it clip. No change at the measured widths.
                style={{
                  left:
                    layout.stageW >= 1200 ? s.left : `min(${s.left}px, calc(100% - ${layout.photos.length ? 251 : 259}px))`,
                  top: s.top,
                }}
              >
                <Quote excerpt={q} />
              </Drift>
            )
          })}
          {layout.photos.length === 0 && (
            // Phone: per-quote credits would collide with the 64px heading (the template has none),
            // so the four reviews are credited together at the foot of the stage.
            <p className="absolute inset-x-6 bottom-6 text-center text-[12px] leading-[1.4] font-light tracking-[0.02em] text-[#666]/80">
              Excerpts from {reviewerList}'s {socialProof.source} reviews
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function Drift({
  progress,
  range,
  from,
  to,
  scale,
  className = '',
  style,
  children,
}: {
  progress: MotionValue<number>
  /** Slice of progress the motion runs over (clamped outside). Defaults to the whole section. */
  range?: [number, number]
  from: number
  to: number
  scale?: [number, number]
  className?: string
  style: CSSProperties
  children: ReactNode
}) {
  const r = range ?? [0, 1]
  // Same Framer-style spring smoothing as the About slider, so drift glides rather than ticks.
  const y = useSpring(useTransform(progress, r, [from, to]), SCROLL_SPRING)
  const s = useSpring(useTransform(progress, r, scale ?? [1, 1]), { ...SCROLL_SPRING, restDelta: 0.001 })
  return (
    <motion.div className={`absolute ${className}`} style={{ ...style, y, scale: s }}>
      {children}
    </motion.div>
  )
}

function Quote({ excerpt }: { excerpt: Excerpt }) {
  const avatar = placeholderReviewerAvatars[excerpt.name]
  return (
    <figure className="relative flex w-[251px] gap-[15px]">
      {avatar ? (
        <img
          src={avatar}
          alt=""
          width={50}
          height={50}
          loading="lazy"
          decoding="async"
          data-placeholder="template-avatar"
          className="mt-[7px] h-[50px] w-[50px] shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="mt-[7px] grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border-2 border-mist bg-lichen text-[16px] font-normal text-forest"
        >
          {excerpt.name[0]}
        </span>
      )}
      {/* Reference quote mark: 17 × 16 SVG in lichen, tucked against the avatar's top-right. */}
      <svg
        aria-hidden="true"
        width="17"
        height="16"
        viewBox="-1 -1 17 16"
        className="absolute top-[-1px] left-[45px]"
      >
        <path
          d="M8.66 13.1V8.72c0-2.4.47-4.37 1.4-5.9.98-1.54 2.54-2.48 4.67-2.82v2.31c-1.27.15-2.17.64-2.7 1.46-.52.83-.78 2.14-.78 3.94l-1.69-.23h5.12v5.62H8.66ZM0 13.1V8.72c0-2.4.47-4.37 1.4-5.9C2.39 1.27 3.94.34 6.08 0v2.31c-1.28.15-2.18.64-2.7 1.46-.53.83-.79 2.14-.79 3.94L.9 7.48h5.12v5.62H0Z"
          fill="#C7CFC4"
        />
      </svg>
      <div className="pt-3">
        <blockquote className="text-[18px] leading-[1.4] font-light tracking-[-0.02em] text-[#666]">
          <p>{excerpt.text}</p>
        </blockquote>
        <figcaption className="mt-1 text-[12px] leading-[1.4] font-light tracking-[0.02em] text-[#666]/80 max-tablet:sr-only">
          {excerpt.name} · {socialProof.source} review
        </figcaption>
      </div>
    </figure>
  )
}

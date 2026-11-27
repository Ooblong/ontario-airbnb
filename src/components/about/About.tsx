import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { images, type ImageAsset } from '../../content/images'
import { SCROLL_SPRING } from '../../lib/motion'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { AnimatedHeading } from '../hero/AnimatedHeading'
import { ImageSlot } from '../ui/ImageSlot'

type Feature = { title: string; text: string; image: ImageAsset }

const features: Feature[] = [
  {
    title: 'Slow mornings',
    text: 'Wake among the pines with a quiet coffee and the forest in view.',
    image: images.aboutSlowMornings,
  },
  {
    title: 'Sauna & cold plunge',
    text: 'Unwind in the private wood barrel sauna, then the seasonal cold plunge.',
    image: images.aboutSaunaRitual,
  },
  {
    title: 'Scandinavian simplicity',
    text: "Soft neutrals, light wood and nothing you don't need.",
    image: images.aboutSimplicity,
  },
  {
    title: 'Time together',
    text: 'Unhurried days for two, away from everyday distractions.',
    image: images.aboutTimeTogether,
  },
]

/**
 * Reference timing (sampled from the template): the block stays pinned for 861px of scroll.
 * During that the card row slides left at ~2.375px per px scrolled — starting ~21px before the
 * pin on desktop and ~77px into it on tablet — and stops after 1878px of travel, whatever the
 * viewport width (so on tablet the last card ends partly cut off, as on the reference).
 */
const PIN = 861
const SPEED = 2.375
const TRAVEL = 1878

/**
 * About — mirrors the reference's "More than just a place to stay" block:
 * centred pill + serif heading + rule, then four photo cards. On desktop the
 * block pins and the cards travel sideways as you scroll (tablet and desktop); on
 * phones (or with reduced motion) the cards sit in a 2-column grid, as on the reference.
 */
export function About() {
  // Reference pins the slider from tablet width up; phones get the 2 × 2 grid.
  const isTablet = useMediaQuery('(min-width: 50rem)')
  const reduce = useReducedMotion()
  const pinned = isTablet && !reduce

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-clip bg-mist text-forest"
      style={{
        backgroundImage:
          'radial-gradient(40% 35% at 0% 30%, rgba(142,159,137,0.28), transparent 70%), radial-gradient(40% 35% at 100% 30%, rgba(142,159,137,0.28), transparent 70%)',
      }}
    >
      {pinned ? <PinnedGallery /> : <GridGallery />}
    </section>
  )
}

function Title() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="rounded-[44px] border border-sage/30 bg-sage/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">
        About the cabin
      </p>
      <AnimatedHeading
        id="about-heading"
        as="h2"
        trigger="inView"
        delay={0}
        stagger={0.02}
        parts={[{ text: 'Made for slowing down.' }]}
        className="font-serif text-[36px] leading-none font-normal tracking-[-0.04em] text-black italic desktop:text-[48px]"
      />
      <span aria-hidden="true" className="h-px w-[135px] bg-[#889883]" />
    </div>
  )
}

/** `slide` = reference tablet/desktop slider card (680px wide); `grid` = reference phone card. */
function Card({ feature, variant, className = '' }: { feature: Feature; variant: 'slide' | 'grid'; className?: string }) {
  const slide = variant === 'slide'
  return (
    <article className={`flex flex-col gap-4 ${className}`}>
      <div
        className={`overflow-hidden rounded-lg ${slide ? 'aspect-[680/539] desktop:aspect-[680/420]' : 'aspect-[163/174] tablet:aspect-[680/420]'}`}
      >
        <ImageSlot asset={feature.image} sizes={slide ? '680px' : '(min-width: 800px) 50vw, 45vw'} />
      </div>
      <div className={slide ? 'flex flex-row items-start justify-between gap-[85px]' : 'flex flex-col'}>
        <h3
          className={`font-serif leading-[1.4] font-normal tracking-[-0.04em] text-moss italic ${
            slide ? 'w-[298px] shrink-0 text-[26px] desktop:text-[32px]' : 'text-[24px] tablet:text-[26px]'
          }`}
        >
          {feature.title}
        </h3>
        <p
          className={`leading-[1.4] font-light tracking-[-0.02em] text-forest ${
            slide ? 'w-[297px] text-[16px]' : 'text-[14px] tablet:text-[16px]'
          }`}
        >
          {feature.text}
        </p>
      </div>
    </article>
  )
}

function GridGallery() {
  return (
    <div className="mx-auto flex w-[calc(100%-33px)] flex-col gap-12 pt-[88px] pb-16 tablet:w-[min(var(--container-content),calc(100%-48px))] desktop:pt-28 desktop:pb-28">
      <Title />
      <div className="grid grid-cols-2 gap-x-4 gap-y-[46px] tablet:gap-x-6 desktop:gap-x-[45px]">
        {features.map((f) => (
          <Card key={f.title} feature={f} variant="grid" />
        ))}
      </div>
    </div>
  )
}

function PinnedGallery() {
  const outerRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const [stickyH, setStickyH] = useState(0)
  const isDesktop = useMediaQuery('(min-width: 75rem)')
  const startAt = isDesktop ? -21 : 77

  // Page position of the section, kept fresh when anything above it changes height.
  const topRef = useRef(0)
  useLayoutEffect(() => {
    const measure = () => {
      if (outerRef.current) topRef.current = outerRef.current.getBoundingClientRect().top + window.scrollY
      if (stickyRef.current) setStickyH(stickyRef.current.offsetHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (stickyRef.current) ro.observe(stickyRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollY } = useScroll()
  const x = useTransform(scrollY, (y) => {
    const d = y - topRef.current
    return Math.max(-TRAVEL, Math.min(0, -SPEED * (d - startAt)))
  })
  // Framer-style scroll smoothing, matched to the reference: the row glides to its target
  // (≈50% in 180ms, settled by ~450ms) with no overshoot, instead of tracking the wheel rigidly.
  const smoothX = useSpring(x, SCROLL_SPRING)

  return (
    <div ref={outerRef} style={{ height: stickyH ? stickyH + PIN : undefined }}>
      <div ref={stickyRef} className="sticky top-0 flex flex-col gap-16 pt-28">
        <div className="container-content">
          <Title />
        </div>
        {/* Reference tablet column is 135px narrower than the viewport; desktop uses the 1110px column. */}
        <div className="mx-auto w-[calc(100%-135px)] overflow-visible desktop:w-[min(var(--container-content),calc(100%-48px))]">
          <motion.div style={{ x: smoothX }} className="flex w-max gap-[45px] will-change-transform">
            {features.map((f) => (
              <Card key={f.title} feature={f} variant="slide" className="w-[680px] shrink-0" />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

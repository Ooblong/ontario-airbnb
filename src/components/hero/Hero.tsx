import { motion, useReducedMotion } from 'framer-motion'
import { images } from '../../content/images'
import { BookingBar } from '../booking/BookingBar'
import { ImageSlot } from '../ui/ImageSlot'
import { AnimatedHeading, type HeadingPart } from './AnimatedHeading'
import { SocialProof } from './SocialProof'

const heading: HeadingPart[] = [
  { text: 'A quiet cabin' },
  { text: 'among', breakBefore: true },
  { text: 'the pines.', serif: true },
]

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 16, filter: 'blur(8px)' } as const),
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.8, delay, ease },
  })

  return (
    <section id="home" aria-label="Introduction" className="relative isolate overflow-hidden bg-forest">
      {/* Photo + forest overlays. Lighter than the reference so the cabin reads clearly;
          the darker left-hand wash keeps the headline legible. */}
      <div className="absolute inset-0 -z-10">
        <ImageSlot asset={images.hero} priority labelPosition="top-right" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(43,51,41,0.35) 0%, rgba(43,51,41,0.12) 22%, rgba(43,51,41,0.18) 55%, rgba(43,51,41,0.7) 84%, #2b3329 98%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,51,41,0.15)_10%,rgba(43,51,41,0.55)_28%,rgba(43,51,41,0.55)_70%)] tablet:bg-[linear-gradient(90deg,rgba(43,51,41,0.72)_0%,rgba(43,51,41,0.5)_35%,rgba(43,51,41,0)_62%)]"
        />
      </div>

      <div className="container-content flex min-h-svh flex-col justify-end gap-10 pt-[351px] pb-6 tablet:pt-32 tablet:gap-14 tablet:pb-8">
        <div className="flex max-w-[621px] flex-col gap-12 tablet:gap-[70px]">
          <div className="flex flex-col gap-4">
            <motion.p
              {...fadeUp(0.05)}
              className="self-start rounded-[44px] border border-lichen/25 bg-white/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-lichen uppercase backdrop-blur-[2px]"
            >
              Rest. Breathe. Reconnect.
            </motion.p>

            <AnimatedHeading
              parts={heading}
              className="text-[40px] leading-[0.92] font-thin tracking-[-0.04em] text-lichen tablet:text-[64px] tablet:leading-[1.1] tablet:font-extralight tablet:tracking-[-0.02em] tablet:text-white desktop:text-[80px] [&_.font-serif]:text-[48px] tablet:[&_.font-serif]:text-[64px] desktop:[&_.font-serif]:text-[80px]"
            />

            <motion.p
              {...fadeUp(0.7)}
              className="max-w-[420px] text-[18px] leading-[1.2] font-light tracking-[-0.04em] text-lichen tablet:text-[24px]"
            >
              A Scandinavian inspired cabin for two in Faraday, Ontario, with a private sauna and seasonal cold plunge.
            </motion.p>
          </div>

          <motion.div {...fadeUp(0.9)}>
            <SocialProof />
          </motion.div>
        </div>

        <motion.div {...fadeUp(1.05)}>
          <BookingBar />
        </motion.div>
      </div>
    </section>
  )
}

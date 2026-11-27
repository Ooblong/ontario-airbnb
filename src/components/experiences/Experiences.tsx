import { motion, useReducedMotion } from 'framer-motion'
import { images, type ImageAsset } from '../../content/images'
import { openBooking } from '../../lib/events'
import { AnimatedHeading } from '../hero/AnimatedHeading'
import { ImageSlot } from '../ui/ImageSlot'

type Experience = { title: string; subtitle: string; image: ImageAsset; href: string }

/** Themes from the brief not already covered by the About section. */
const experiences: Experience[] = [
  {
    title: 'Cosy evenings',
    subtitle: 'by the fireplace or the fire pit',
    image: images.experienceEvenings,
    href: '#cabin',
  },
  {
    title: 'Winter warmth',
    subtitle: 'the sauna among snow-covered pines',
    image: images.experienceWinter,
    href: '#about',
  },
  {
    title: 'Exploring Ontario',
    subtitle: 'lakes, trails and provincial parks nearby',
    image: images.experienceExplore,
    href: '#contact',
  },
]

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Experiences — adapts the reference "Events" block ("A perfect setting to celebrate"):
 * pill + 48px two-weight heading left, small text link right, then three photo cards
 * (photo radius 16, 24px title, sage subtitle, lichen arrow circle).
 * Tablet keeps three across (20px titles); phones stack the cards with the link under the heading.
 */
export function Experiences() {
  const reduce = useReducedMotion()

  return (
    <section id="experiences" aria-labelledby="experiences-heading" className="scroll-mt-20 bg-mist text-forest">
      <div className="mx-auto flex w-[min(var(--container-content),calc(100%-48px))] flex-col gap-12 py-[88px] tablet:w-[min(var(--container-content),calc(100%-64px))] desktop:gap-10">
        <div className="flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="flex max-w-[555px] flex-col gap-6 tablet:max-w-[486px] desktop:max-w-[555px]">
            <p className="self-start rounded-[44px] border border-sage/30 bg-sage/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">
              Experiences
            </p>
            <AnimatedHeading
              id="experiences-heading"
              as="h2"
              trigger="inView"
              delay={0}
              stagger={0.012}
              parts={[{ text: 'Slow days, cosy evenings and' }, { text: 'Ontario on your doorstep.', bold: true }]}
              className="text-[32px] leading-none font-light tracking-[-0.04em] text-forest desktop:text-[48px]"
            />
          </div>
          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault()
              openBooking()
            }}
            className="roll shrink-0 self-start text-[14px] leading-[1.2] font-light text-forest tablet:self-end"
          >
            <span>Check availability</span>
            <span aria-hidden="true">Check availability</span>
          </a>
        </div>

        <ul className="flex flex-col gap-8 tablet:flex-row tablet:gap-8 desktop:gap-4">
          {experiences.map((x, i) => (
            <li key={x.title} className="min-w-0 flex-1">
              <a href={x.href} className="group flex flex-col gap-3">
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease }}
                  className="h-[267px] overflow-hidden rounded-2xl"
                >
                  <ImageSlot
                    asset={x.image}
                    sizes="(min-width: 1200px) 360px, (min-width: 800px) 33vw, 90vw"
                    className="transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.04]"
                  />
                </motion.div>
                <div className="flex flex-col gap-4 px-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[20px] leading-[1.2] font-light tracking-[-0.04em] text-black desktop:text-[24px]">
                      {x.title}
                    </h3>
                    <p className="text-[16px] leading-[1.2] font-light tracking-[-0.02em] text-[#5d7656]">{x.subtitle}</p>
                  </div>
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="shrink-0">
                    <circle cx="12" cy="12" r="12" className="fill-lichen" />
                    <g className="origin-center [transform-box:fill-box] transition-transform duration-500 ease-(--ease-soft) group-hover:translate-x-0.5">
                      <path
                        d="M 0.805 8 L 0 7.204 L 6.075 1.197 L 0.729 1.126 L 0.744 0 L 8 0.096 L 8 7.189 L 6.861 7.189 L 6.861 2.011 Z"
                        transform="translate(8 8) rotate(45 4 4)"
                        className="fill-black"
                      />
                    </g>
                  </svg>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

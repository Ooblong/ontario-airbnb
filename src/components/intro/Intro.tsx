import { motion, useReducedMotion } from 'framer-motion'
import { brand, property } from '../../content/property'
import { AnimatedHeading, type HeadingPart } from '../hero/AnimatedHeading'
import { TagPill } from '../ui/TagPill'

const statement: HeadingPart[] = [
  { text: `Among ${property.specs.acres} acres of red and white pines, ${brand.name} is made for` },
  { text: 'slow mornings and deep exhales.', bold: true },
]

/**
 * Intro statement — mirrors the reference's dark band directly under the hero:
 * tag pill left, large two-weight statement right, short sage paragraph below.
 */
export function Intro() {
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="intro-heading" className="bg-forest pt-20 pb-[88px] desktop:pt-28 desktop:pb-28">
      <div className="container-content flex flex-col gap-6 desktop:flex-row desktop:justify-between desktop:gap-[126px]">
        <TagPill className="shrink-0">Rest. Breathe. Reconnect.</TagPill>

        <div className="flex max-w-[792px] flex-col gap-8">
          <AnimatedHeading
              id="intro-heading"
              as="h2"
              trigger="inView"
              delay={0}
              stagger={0.012}
              parts={statement}
              className="text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-lichen desktop:text-[48px] desktop:leading-none"
            />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[462px] text-[16px] leading-[1.4] font-light tracking-[-0.02em] text-sage"
          >
            A {property.specs.sizeSqFt} sq ft Scandinavian inspired cabin with floor-to-ceiling windows, soft neutrals and
            light wood. Less is more here: the forest, a wood barrel sauna and time together.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

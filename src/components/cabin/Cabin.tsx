import { motion, useReducedMotion } from 'framer-motion'
import { images, type ImageAsset } from '../../content/images'
import { property } from '../../content/property'
import { openBooking } from '../../lib/events'
import { AnimatedHeading } from '../hero/AnimatedHeading'
import { ArrowCircle } from '../ui/ArrowCircle'
import { ImageSlot } from '../ui/ImageSlot'

type CabinCard = {
  title: string
  subtitle: string
  features: string[]
  /** Replaces the reference's "$ 699 / night" slot — no prices are published yet. */
  figure: { value: string; label: string }
  image: ImageAsset
}

const { specs } = property

const cards: CabinCard[] = [
  {
    title: 'The Cabin',
    subtitle: `A private ${specs.sizeSqFt} sq ft retreat on ${specs.acres} acres of red and white pines.`,
    features: [
      `Up to ${specs.maxGuests} adults · ${specs.bedrooms} bedroom · ${specs.bathrooms} bathroom`,
      'Private wood barrel sauna and seasonal cold plunge.',
      'Indoor fireplace and outdoor fire pit, with firewood provided.',
      'Private deck with twinkle lights for cosy evenings.',
      'Complimentary Ontario Provincial Parks pass.',
    ],
    figure: { value: `${specs.sizeSqFt} sq ft`, label: `on ${specs.acres} acres` },
    image: images.cabinExterior,
  },
  {
    title: 'Inside',
    subtitle: 'Soft neutrals, light wood and everything you need for a slow, comfortable stay.',
    features: [
      'Queen-sized Endy mattress with 100% organic cotton sheets.',
      'Kitchenette with electric stovetop, mini fridge and freezer.',
      'Heated bathroom floors and a standing rain shower.',
      'Washer, dryer, bathrobes and eco-conscious bath products.',
      'Wi-Fi, a dedicated workspace and central air conditioning.',
    ],
    figure: { value: property.checkIn, label: 'check-in' },
    image: images.cabinInterior,
  },
]

const ease = [0.22, 1, 0.36, 1] as const

/**
 * The Cabin — adapts the reference's "Unique stay experiences" accommodations
 * block. Intro (pill, two-weight heading, grey paragraph) then large bordered
 * cards: details + checklist + figure + Book button left, tall photo right.
 */
export function Cabin() {
  const reduce = useReducedMotion()

  return (
    <section id="cabin" aria-labelledby="cabin-heading" className="bg-mist text-forest">
      <div className="container-content flex flex-col gap-[88px] pt-16 pb-[88px] tablet:pt-[88px] desktop:gap-[119px] desktop:pt-28 desktop:pb-28">
        <div className="flex max-w-[733px] flex-col gap-6">
          <p className="self-start rounded-[44px] border border-sage/30 bg-sage/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">
            The cabin
          </p>
          <AnimatedHeading
            id="cabin-heading"
            as="h2"
            trigger="inView"
            delay={0}
            stagger={0.012}
            parts={[
              { text: 'Thoughtfully curated for rest, privacy and' },
              { text: 'time together in nature.', bold: true },
            ]}
            className="text-[32px] leading-none font-light tracking-[-0.04em] text-forest desktop:text-[48px]"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="max-w-[462px] text-[16px] leading-[1.4] font-light tracking-[-0.02em] text-[#666]"
          >
            An open concept layout with a cosy living space, a kitchenette and floor-to-ceiling windows that open onto
            the forest.
          </motion.p>
        </div>

        <div className="flex flex-col gap-6 desktop:gap-16">
          {cards.map((card) => (
            <Card key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Card({ card }: { card: CabinCard }) {
  const reduce = useReducedMotion()
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease }}
      className="flex flex-col-reverse gap-8 rounded-3xl border border-sage/25 p-[15px] transition-colors duration-500 hover:bg-mist/60 tablet:p-6 desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-[115px] desktop:py-6 desktop:pr-6 desktop:pl-10"
    >
      <div className="flex flex-col gap-8 px-2 pb-4 tablet:px-4 desktop:w-[415px] desktop:shrink-0 desktop:px-0 desktop:pt-10 desktop:pb-0">
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-[36px] leading-none tracking-[-0.04em] text-forest italic desktop:text-[48px]">
            {card.title}
          </h3>
          <p className="text-[18px] leading-[1.2] font-light tracking-[-0.04em] text-[#5d7656] tablet:text-[20px] desktop:text-[24px]">
            {card.subtitle}
          </p>
          <ul>
            {card.features.map((f) => (
              <li key={f} className="flex items-start gap-2 py-1">
                <span aria-hidden="true" className="grid h-[29px] w-[29px] shrink-0 place-items-center rounded-full bg-sage/10">
                  <svg viewBox="0 0 11 9" width="11" height="9">
                    <path
                      d="M 3.891 5.307 L 9.22 0 L 10.738 1.511 L 3.891 8.33 L 0 4.455 L 1.518 2.944 Z"
                      className="fill-sage"
                    />
                  </svg>
                </span>
                <span className="pt-1 text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#444]">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-4">
          <p className="flex items-baseline gap-2.5 pr-4">
            <span className="text-[20px] leading-[1.2] font-light tracking-[-0.04em] text-black desktop:text-[24px]">{card.figure.value}</span>
            <span className="text-[16px] leading-[1.2] font-light tracking-[-0.02em] text-black">{card.figure.label}</span>
          </p>
          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault()
              openBooking()
            }}
            className="group inline-flex h-14 items-center gap-2 rounded-[40px] bg-white py-4 pr-4 pl-6 text-[14px] leading-[1.2] font-light text-black shadow-[0_8px_24px_-12px_rgba(43,51,41,0.25)] transition-colors duration-300 hover:bg-forest hover:text-mist"
          >
            Book a stay
            <ArrowCircle tone="mist" />
          </a>
        </div>
      </div>

      <div className="aspect-[295/263] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(43,51,41,0.45)] tablet:aspect-[16/10] desktop:aspect-auto desktop:h-[660px] desktop:w-[516px] desktop:shrink-0">
        <ImageSlot asset={card.image} sizes="(min-width: 1200px) 516px, 90vw" />
      </div>
    </motion.article>
  )
}

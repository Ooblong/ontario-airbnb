import { motion, useReducedMotion } from 'framer-motion'
import { placeholderReviewerAvatars } from '../../content/images'
import { reviews, socialProof } from '../../content/property'
import { AnimatedHeading } from '../hero/AnimatedHeading'

/**
 * Four full, unedited Airbnb reviews (client asked for one more than the reference's three):
 * four columns on desktop, 2 × 2 on tablet, stacked on phones.
 */
const shown = ['Erini', 'Noah', 'Anna', 'Tyler']
  .map((name) => reviews.find((r) => r.name === name))
  .filter((r): r is (typeof reviews)[number] => !!r)

const STAR =
  'M5.25779 19.9739C5.02342 19.9739 4.78904 19.8958 4.58071 19.7396C4.16405 19.4271 4.0078 18.9323 4.16405 18.4375L5.96092 12.9167C6.03904 12.6823 5.96092 12.3958 5.75259 12.2656L1.06509 8.85416C0.648423 8.54166 0.492173 8.04687 0.648423 7.55208C0.804673 7.05729 1.24738 6.74479 1.74217 6.74479H7.54946C7.80988 6.74479 8.04425 6.58854 8.12238 6.32812L9.91925 0.807291C10.0755 0.3125 10.5182 0 11.013 0C11.5078 0 11.9505 0.3125 12.1067 0.807291L13.8776 6.35416C13.9557 6.58854 14.1901 6.77083 14.4505 6.77083H20.2578C20.7786 6.77083 21.1953 7.08333 21.3515 7.57812C21.5078 8.07291 21.3515 8.5677 20.9349 8.8802L16.2474 12.2917C16.039 12.4479 15.9609 12.7083 16.039 12.9427L17.8359 18.4635C17.9922 18.9583 17.8359 19.4531 17.4192 19.7656C17.0026 20.0781 16.4817 20.0781 16.0651 19.7656L11.3776 16.3542C11.1692 16.1979 10.8828 16.1979 10.6745 16.3542L5.98696 19.7656C5.72654 19.8958 5.49217 19.9739 5.25779 19.9739Z'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Testimonials — mirrors the reference "Reflections from our guests": pill + heading,
 * then three columns (five stars, review text, round portrait with name and town).
 * Tablet keeps three columns; phones stack them.
 */
export function Testimonials() {
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="testimonials-heading" className="bg-mist text-forest">
      <div className="mx-auto flex w-[min(var(--container-content),calc(100%-48px))] flex-col gap-[74px] pt-[88px] pb-28 tablet:w-[min(var(--container-content),calc(100%-64px))]">
        <div className="flex flex-col gap-6">
          <p className="self-start rounded-[44px] border border-sage/30 bg-sage/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">
            {socialProof.source} guest reviews
          </p>
          <AnimatedHeading
            id="testimonials-heading"
            as="h2"
            trigger="inView"
            delay={0}
            stagger={0.015}
            parts={[{ text: 'In our guests’ words' }]}
            className="text-[32px] leading-none font-light tracking-[-0.04em] text-forest desktop:text-[48px]"
          />
        </div>

        <ul className="grid grid-cols-1 gap-[92px] tablet:grid-cols-2 tablet:items-start tablet:gap-x-8 tablet:gap-y-16 desktop:grid-cols-4">
          {shown.map((r, i) => {
            const avatar = placeholderReviewerAvatars[r.name]
            return (
              <motion.li
                key={r.name}
                initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease }}
                className="min-w-0"
              >
                <figure className="flex flex-col gap-8">
                  <div className="flex flex-col gap-6">
                    <div className="flex" role="img" aria-label="Rated 5 out of 5">
                      {Array.from({ length: 5 }, (_, s) => (
                        <svg key={s} viewBox="0 0 22 20" width="22" height="20" aria-hidden="true">
                          <path d={STAR} fill="#C7CFC4" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-[16px] leading-[1.4] font-light tracking-[-0.02em] text-[#666]">
                      <p>{r.quote}</p>
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center gap-[26px]">
                    {avatar ? (
                      <img
                        src={avatar}
                        alt=""
                        width={88}
                        height={88}
                        loading="lazy"
                        decoding="async"
                        data-placeholder="template-avatar"
                        className="h-[61px] w-[61px] shrink-0 rounded-full object-cover shadow-[0_5px_16px_rgba(0,0,0,0.1)] tablet:h-[88px] tablet:w-[88px]"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid h-[61px] w-[61px] shrink-0 place-items-center rounded-full bg-lichen text-[20px] text-forest shadow-[0_5px_16px_rgba(0,0,0,0.1)] tablet:h-[88px] tablet:w-[88px]"
                      >
                        {r.name[0]}
                      </span>
                    )}
                    <div className="flex min-w-0 flex-col gap-2">
                      <p className="text-[18px] leading-[1.2] font-light tracking-[-0.04em] text-black desktop:text-[24px]">
                        {r.name}
                      </p>
                      <p className="text-[16px] leading-[1.2] font-light tracking-[-0.02em] text-sage">from {r.from}</p>
                    </div>
                  </figcaption>
                </figure>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

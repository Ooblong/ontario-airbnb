import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { faqs } from '../../content/property'
import { AnimatedHeading } from '../hero/AnimatedHeading'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * FAQ — mirrors the reference "Frequently asked questions":
 * desktop: pill + 48px heading on the left (443px), accordion on the right (447px);
 * tablet/phone: stacked, 32px heading, accordion 736px / full width.
 * Rows: 24px vertical padding, 16px sage-green question, 25px plus that folds into a minus,
 * hairline divider; open answers in 14px text, 16px below the question.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null)
  const reduce = useReducedMotion()
  const baseId = useId()

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 bg-mist text-forest">
      <div className="mx-auto flex w-[min(var(--container-content),calc(100%-48px))] flex-col gap-8 pt-[72px] pb-[88px] tablet:w-[min(var(--container-content),calc(100%-64px))] tablet:pt-[62px] desktop:flex-row desktop:pt-[81px] desktop:pl-[96px]">
        <div className="flex flex-col gap-6 desktop:w-[443px] desktop:shrink-0">
          <p className="self-start rounded-[44px] border border-sage/30 bg-sage/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">
            FAQ
          </p>
          <AnimatedHeading
            id="faq-heading"
            as="h2"
            trigger="inView"
            delay={0}
            stagger={0.015}
            parts={[{ text: 'Frequently asked questions' }]}
            className="text-[32px] leading-none font-light tracking-[-0.04em] text-forest desktop:max-w-[400px] desktop:text-[48px]"
          />
        </div>

        <ul className="w-full tablet:max-w-[736px] desktop:w-[447px] desktop:shrink-0">
          {faqs.map((f, i) => {
            const isOpen = open === i
            const btnId = `${baseId}-q${i}`
            const panelId = `${baseId}-a${i}`
            return (
              <motion.li
                key={f.q}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: Math.min(i, 5) * 0.05, ease }}
                className="border-b border-[#444]/20"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center gap-6 pt-6 pb-[23px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                  >
                    <span
                      className={`flex-1 text-[16px] leading-[1.2] font-light tracking-[-0.02em] transition-colors duration-300 ${
                        isOpen ? 'text-forest' : 'text-[#5d7656]'
                      }`}
                    >
                      {f.q}
                    </span>
                    <span aria-hidden="true" className="relative h-6 w-6 shrink-0">
                      <span className="absolute top-1/2 left-0 h-px w-[25px] -translate-y-1/2 bg-forest" />
                      <span
                        className="absolute top-0 left-1/2 h-[25px] w-px -translate-x-1/2 bg-forest transition-transform duration-400 ease-(--ease-soft)"
                        style={{ transform: `translateX(-50%) rotate(${isOpen ? 90 : 0}deg)` }}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      // Answer sits 16px under the question: pull it up into the row's bottom padding.
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: 'auto', opacity: 1, marginTop: -7 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="pr-12 pb-6 text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-black">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

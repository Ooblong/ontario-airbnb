import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export type HeadingPart = { text: string; serif?: boolean; bold?: boolean; breakBefore?: boolean }

type Props = {
  parts: HeadingPart[]
  className?: string
  as?: 'h1' | 'h2'
  id?: string
  /** 'load' animates immediately (hero); 'inView' when scrolled into view. */
  trigger?: 'load' | 'inView'
  /** Seconds before the first letter starts. */
  delay?: number
  /** Seconds between letters (or words). */
  stagger?: number
  /** Reveal unit: letters (hero, intro) or whole words (reference "A lasting experience"). */
  by?: 'letter' | 'word'
}

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Letter-by-letter blur-and-rise reveal, as used on the reference's headings.
 * Words never break mid-word; screen readers get the plain sentence.
 */
export function AnimatedHeading({
  parts,
  className = '',
  as = 'h1',
  id,
  trigger = 'load',
  delay = 0.2,
  stagger = 0.025,
  by = 'letter',
}: Props) {
  const reduce = useReducedMotion()
  const Tag = as === 'h1' ? motion.h1 : motion.h2
  const label = parts.map((p) => p.text).join(' ')
  let i = 0

  const letter = {
    hidden: { opacity: 0, y: by === 'word' ? 10 : 14, filter: 'blur(10px)' },
    shown: (idx: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.7, delay: delay + idx * stagger, ease },
    }),
  }

  const triggerProps =
    trigger === 'load'
      ? { initial: reduce ? false : ('hidden' as const), animate: 'shown' }
      : { initial: reduce ? false : ('hidden' as const), whileInView: 'shown', viewport: { once: true, amount: 0.3 } }

  return (
    <Tag id={id} className={className} aria-label={label} {...triggerProps}>
      {parts.map((part, pi) => (
        <span
          key={pi}
          aria-hidden="true"
          className={part.serif ? 'font-serif font-normal italic' : part.bold ? 'font-bold' : undefined}
        >
          {part.breakBefore && <br />}
          {part.text.split(' ').map((word, wi, words) => (
            <Fragment key={wi}>
              {by === 'word' ? (
                <motion.span className="inline-block whitespace-nowrap" variants={letter} custom={i++}>
                  {word}
                </motion.span>
              ) : (
              <span className="inline-block whitespace-nowrap">
                {[...word].map((ch) => {
                  const idx = i++
                  return (
                    <motion.span key={idx} className="inline-block" variants={letter} custom={idx}>
                      {ch}
                    </motion.span>
                  )
                })}
              </span>
              )}
              {wi < words.length - 1 && ' '}
            </Fragment>
          ))}
          {/* Always keep a space between parts, even before a line break, so the page text reads
              "cabin among" rather than "cabinamong" for search engines and copy-paste. */}
          {pi < parts.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  )
}

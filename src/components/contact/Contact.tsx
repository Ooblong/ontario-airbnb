import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Mail, MapPin, Phone, Users, type LucideIcon } from 'lucide-react'
import { contact, property, socialProof } from '../../content/property'
import { AnimatedHeading } from '../hero/AnimatedHeading'
import { ArrowCircle } from '../ui/ArrowCircle'

type Row = { icon: LucideIcon; label: string; value: ReactNode; href?: string; note?: string }

const rows: Row[] = [
  { icon: Users, label: 'Your hosts', value: `${property.hosts.join(' and ')}` },
  ...(contact.email ? [{ icon: Mail, label: 'E-mail', value: contact.email, href: `mailto:${contact.email}` }] : []),
  ...(contact.phone
    ? [{ icon: Phone, label: 'Telephone', value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, '')}` }]
    : []),
  { icon: Clock, label: 'Response time', value: `Usually ${socialProof.responseTime}` },
  {
    icon: MapPin,
    label: 'Location',
    value: property.location.display,
    note: 'The exact address is shared after booking.',
  },
]

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Contact — mirrors the reference "Get in touch with us" on its lichen band:
 * left: pill, heading, icon rows (label + value); right: intro line, underlined fields,
 * white "Send message" pill. Desktop 441 / 444px columns (96px inset), tablet 356 / 433px,
 * phone stacked with the button centred.
 * Email / phone rows appear only once real details are set in `content/property.ts`.
 */
export function Contact() {
  const [status, setStatus] = useState<'idle' | 'preview' | 'sending' | 'sent' | 'error'>('idle')
  const noticeId = useId()

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!contact.formEndpoint) {
      setStatus('preview')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.currentTarget),
      })
      setStatus(res.ok ? 'sent' : 'error')
      if (res.ok) e.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 bg-lichen text-forest">
      <div className="mx-auto flex w-[min(var(--container-content),calc(100%-48px))] flex-col gap-[72px] pt-[88px] pb-[88px] tablet:w-[min(var(--container-content),calc(100%-64px))] tablet:flex-row tablet:gap-8 tablet:pt-28 tablet:pb-28 desktop:pl-[96px]">
        {/* Left: heading + details */}
        <div className="flex flex-col gap-[63px] tablet:min-w-0 tablet:flex-1 tablet:max-w-[356px] desktop:max-w-[441px]">
          <div className="flex flex-col gap-6">
            <p className="self-start rounded-[44px] border border-[#5d7656]/15 bg-sage/5 px-3 py-[3px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">
              Get in touch
            </p>
            <AnimatedHeading
              id="contact-heading"
              as="h2"
              trigger="inView"
              delay={0}
              stagger={0.012}
              parts={[{ text: 'Questions before you book? We’re here for you.' }]}
              className="text-[28px] leading-[1.1] font-light tracking-[-0.04em] text-black tablet:text-[26px] desktop:text-[32px]"
            />
          </div>

          <ul className="flex flex-col gap-[27px]">
            {rows.map(({ icon: Icon, label, value, href, note }) => (
              <li key={label} className="flex gap-[21px]">
                <Icon aria-hidden="true" size={24} strokeWidth={1} className="shrink-0 text-black" />
                <div className="flex min-w-0 flex-col gap-[10px]">
                  <p className="text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">{label}</p>
                  <p className="text-[18px] leading-[1.4] font-light tracking-[-0.02em] text-forest">
                    {href ? (
                      <a href={href} className="underline-offset-4 hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                    {note && (
                      <span className="mt-1 block text-[14px] leading-[1.4] text-[#666]">{note}</span>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: form */}
        <form
          onSubmit={onSubmit}
          aria-describedby={status !== 'idle' ? noticeId : undefined}
          className="flex flex-col gap-6 tablet:min-w-0 tablet:flex-1 tablet:max-w-[433px] desktop:max-w-[444px]"
        >
          <p className="text-[18px] leading-[1.4] font-light tracking-[-0.02em] text-[#666]">
            Or send {property.hosts.join(' and ')} a message.
          </p>
          <Field label="Name">
            {(id) => <input id={id} name="name" type="text" autoComplete="name" required className={inputClass} />}
          </Field>
          <Field label="E-mail">
            {(id) => (
              <input id={id} name="email" type="email" autoComplete="email" required className={inputClass} />
            )}
          </Field>
          <Field label="Message" gap="gap-[10px]">
            {(id) => <textarea id={id} name="message" rows={4} required className={`${inputClass} !h-[100px] resize-y`} />}
          </Field>

          <div className="flex flex-col max-tablet:items-center tablet:items-end">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="group inline-flex h-14 cursor-pointer items-center gap-2 rounded-[40px] border border-lichen bg-white py-4 pr-4 pl-6 text-[14px] leading-[1.2] font-light text-black transition-colors duration-300 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <ArrowCircle />
            </button>

            <div aria-live="polite" id={noticeId} className="w-full">
              <AnimatePresence>
                {status !== 'idle' && status !== 'sending' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="mt-4 rounded-2xl border border-forest/15 bg-mist/70 px-4 py-3 text-[14px] leading-[1.4] font-light text-forest"
                  >
                    {status === 'preview' && (
                      <>
                        <span className="mb-1 block text-[12px] tracking-[0.08em] text-[#666] uppercase">Website preview</span>
                        This form isn’t connected yet, so your message has <strong className="font-normal">not</strong> been
                        sent. For now, please message {property.hosts.join(' and ')} on{' '}
                        <a href={property.airbnbUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                          {socialProof.source}
                        </a>
                        .
                      </>
                    )}
                    {status === 'sent' && 'Thank you — your message has been sent.'}
                    {status === 'error' && 'Sorry, something went wrong and your message wasn’t sent. Please try again.'}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

/** Reference field: 12px padding, 1px underline in forest/30 that turns moss on focus. */
const inputClass =
  'w-full border-0 border-b border-forest/30 bg-transparent p-3 text-[14px] leading-[1.2] h-[50px] text-forest outline-none transition-colors duration-300 focus:border-moss focus-visible:border-moss'

function Field({ label, gap = 'gap-[10px]', children }: { label: string; gap?: string; children: (id: string) => ReactNode }) {
  const id = useId()
  return (
    <div className={`flex flex-col ${gap}`}>
      <label htmlFor={id} className="text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-[#666] uppercase">
        {label}
      </label>
      {children(id)}
    </div>
  )
}

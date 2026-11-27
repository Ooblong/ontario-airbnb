import { useCallback, useEffect, useId, useRef, useState, type ReactNode, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import { booking, property } from '../../content/property'
import { requestAvailability } from '../../lib/booking'
import { formatShort, nightsBetween, todayISO, type ISODate } from '../../lib/dates'
import { OPEN_BOOKING_EVENT } from '../../lib/events'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { ArrowCircle } from '../ui/ArrowCircle'
import { Calendar } from './Calendar'

type Panel = null | 'checkIn' | 'checkOut' | 'guests' | 'notice'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Hero booking bar — layout from the secondary reference, styled with the
 * primary template's tokens. Front-end only: see src/lib/booking.ts.
 */
export function BookingBar() {
  const today = todayISO()
  const [checkIn, setCheckIn] = useState<ISODate | null>(null)
  const [checkOut, setCheckOut] = useState<ISODate | null>(null)
  const [adults, setAdults] = useState<number>(booking.maxAdults)
  const [panel, setPanel] = useState<Panel>(null)
  const [error, setError] = useState<string | null>(null)

  const isTablet = useMediaQuery('(min-width: 50rem)')
  const isWide = useMediaQuery('(min-width: 62rem)')
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const checkInRef = useRef<HTMLButtonElement>(null)
  const checkOutRef = useRef<HTMLButtonElement>(null)
  const guestsRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const errorId = useId()

  const close = useCallback((returnFocus = true) => {
    setPanel((current) => {
      if (returnFocus) {
        const target =
          current === 'checkIn' ? checkInRef : current === 'checkOut' ? checkOutRef : current === 'guests' ? guestsRef : null
        requestAnimationFrame(() => target?.current?.focus({ preventScroll: true }))
      }
      return null
    })
  }, [])

  // Escape + click outside close the open panel.
  useEffect(() => {
    if (!panel) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node
      if (rootRef.current?.contains(t) || panelRef.current?.contains(t)) return
      close(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [panel, close])

  // Mobile sheet locks page scroll.
  useEffect(() => {
    if (!panel || isTablet) return
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [panel, isTablet])

  // "Book a stay" buttons elsewhere open the check-in calendar.
  useEffect(() => {
    const onOpen = () => {
      rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setPanel('checkIn')
    }
    window.addEventListener(OPEN_BOOKING_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_BOOKING_EVENT, onOpen)
  }, [])

  const handleDate = (d: ISODate) => {
    setError(null)
    if (panel === 'checkIn') {
      setCheckIn(d)
      if (checkOut && checkOut <= d) setCheckOut(null)
      setPanel('checkOut')
    } else {
      setCheckOut(d)
      setPanel(null)
      requestAnimationFrame(() => guestsRef.current?.focus({ preventScroll: true }))
    }
  }

  const submit = () => {
    if (!checkIn) {
      setError('Please choose a check-in date.')
      setPanel('checkIn')
      return
    }
    if (!checkOut || checkOut <= checkIn) {
      setError('Please choose a check-out date after check-in.')
      setPanel('checkOut')
      return
    }
    setError(null)
    const result = requestAvailability({ checkIn, checkOut, adults })
    if (result.kind === 'redirect') window.location.assign(result.url)
    else setPanel('notice')
  }

  // Phone: the sheet renders at <body> level so ancestor transforms can't trap `position: fixed`.
  const portal = (node: ReactNode) => (isTablet ? node : createPortal(node, document.body))

  const toggle = (p:Exclude<Panel, null | 'notice'>) => setPanel((cur) => (cur === p ? null : p))
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0

  return (
    <div ref={rootRef} id="book" className="relative scroll-mt-32">
      <form
        aria-label="Check availability"
        aria-describedby={error ? errorId : undefined}
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="flex flex-col gap-4 rounded-[28px] bg-mist/[0.92] p-[22px] text-forest backdrop-blur-md tablet:h-[72px] tablet:flex-row tablet:items-center tablet:gap-7 tablet:rounded-full tablet:py-0 tablet:pr-3.5 tablet:pl-10"
      >
        <Field
          ref={checkInRef}
          label="Check-in"
          value={checkIn ? formatShort(checkIn) : null}
          placeholder="Add date"
          expanded={panel === 'checkIn'}
          controls={panelId}
          onClick={() => toggle('checkIn')}
        />
        <Divider />
        <Field
          ref={checkOutRef}
          label="Check-out"
          value={checkOut ? formatShort(checkOut) : null}
          placeholder="Add date"
          expanded={panel === 'checkOut'}
          controls={panelId}
          onClick={() => toggle(checkIn ? 'checkOut' : 'checkIn')}
        />
        <Divider />
        <Field
          ref={guestsRef}
          label="Guests"
          value={`${adults} ${adults === 1 ? 'adult' : 'adults'}`}
          expanded={panel === 'guests'}
          controls={panelId}
          onClick={() => toggle('guests')}
        />
        <Divider />
        <button
          type="submit"
          className="group mt-1 inline-flex h-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-forest pr-2.5 pl-6 text-[13px] font-normal text-mist transition-colors duration-300 hover:bg-moss tablet:mt-0"
        >
          Check availability
          <ArrowCircle tone="mist" />
        </button>
      </form>

      <p id={errorId} role="alert" className="sr-only">
        {error}
      </p>

      {portal(
        <AnimatePresence>
        {panel && (
          <>
            {!isTablet && (
              <motion.div
                key="scrim"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-forest/60"
              />
            )}
            <motion.div
              key="panel"
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-modal={!isTablet || undefined}
              aria-label={
                panel === 'guests'
                  ? 'Choose guests'
                  : panel === 'notice'
                    ? 'Preview notice'
                    : panel === 'checkIn'
                      ? 'Choose check-in date'
                      : 'Choose check-out date'
              }
              initial={isTablet ? { opacity: 0, y: 8, filter: 'blur(6px)' } : { y: '100%' }}
              animate={isTablet ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { y: 0 }}
              exit={isTablet ? { opacity: 0, y: 8, filter: 'blur(6px)' } : { y: '100%' }}
              transition={{ duration: 0.4, ease }}
              className={`z-[61] text-forest ${
                isTablet
                  ? `absolute bottom-[calc(100%+12px)] rounded-[28px] bg-mist p-6 shadow-[0_24px_60px_-20px_rgba(20,26,19,0.45)] ${
                      panel === 'guests' ? 'right-0 w-[340px]' : panel === 'notice' ? 'right-0 w-[400px]' : 'left-0'
                    }`
                  : 'fixed inset-x-0 bottom-0 max-h-[85svh] overflow-y-auto rounded-t-[28px] bg-mist px-[22px] pt-5 pb-[max(22px,env(safe-area-inset-bottom))]'
              }`}
            >
              {!isTablet && (
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-[11px] tracking-[0.08em] text-forest/70 uppercase">
                    {panel === 'guests' ? 'Guests' : panel === 'notice' ? 'Preview' : panel === 'checkIn' ? 'Check-in' : 'Check-out'}
                  </p>
                  <button
                    type="button"
                    onClick={() => close()}
                    aria-label="Close"
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-forest/5"
                  >
                    <X size={18} strokeWidth={1.5} />
                  </button>
                </div>
              )}

              {(panel === 'checkIn' || panel === 'checkOut') && (
                <>
                  <Calendar
                    key={panel}
                    today={today}
                    checkIn={checkIn}
                    checkOut={checkOut}
                    selecting={panel}
                    onSelect={handleDate}
                    months={isWide ? 2 : 1}
                  />
                  <div className="mt-4 flex min-h-5 items-center justify-between gap-4 border-t border-forest/10 pt-4 text-[13px]">
                    <p className="text-forest/70" aria-live="polite">
                      {error ??
                        (panel === 'checkIn'
                          ? `Check-in after ${property.checkIn}`
                          : checkIn
                            ? `Check-in ${formatShort(checkIn)} · choose check-out (before ${property.checkOut})`
                            : 'Choose check-out')}
                    </p>
                    {(checkIn || checkOut) && (
                      <button
                        type="button"
                        onClick={() => {
                          setCheckIn(null)
                          setCheckOut(null)
                          setPanel('checkIn')
                        }}
                        className="shrink-0 underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
                      >
                        Clear dates
                      </button>
                    )}
                  </div>
                </>
              )}

              {panel === 'guests' && <GuestPicker adults={adults} onChange={setAdults} onDone={() => close()} />}

              {panel === 'notice' && checkIn && checkOut && (
                <PreviewNotice>
                  {formatShort(checkIn)} – {formatShort(checkOut)} · {nights} {nights === 1 ? 'night' : 'nights'} · {adults}{' '}
                  {adults === 1 ? 'adult' : 'adults'}
                </PreviewNotice>
              )}
            </motion.div>
          </>
        )}
        </AnimatePresence>,
      )}
    </div>
  )
}

type FieldProps = {
  label: string
  value: string | null
  placeholder?: string
  expanded: boolean
  controls: string
  onClick: () => void
  ref: Ref<HTMLButtonElement>
}

function Field({ label, value, placeholder, expanded, controls, onClick, ref }: FieldProps) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={expanded}
      aria-controls={expanded ? controls : undefined}
      className="group flex min-w-0 flex-1 flex-col items-start gap-[3px] rounded-xl text-left outline-offset-4"
    >
      <span className="text-[11px] leading-[1.45] font-normal tracking-[0.08em] text-forest/65 uppercase">{label}</span>
      <span
        className={`text-[15px] leading-[1.55] font-normal transition-colors ${
          value ? 'text-forest' : 'text-forest/55'
        } ${expanded ? 'underline decoration-forest/40 underline-offset-4' : 'group-hover:text-forest'}`}
      >
        {value ?? placeholder}
      </span>
    </button>
  )
}

function Divider() {
  return <span aria-hidden="true" className="hidden h-8 w-px shrink-0 bg-forest/[0.18] tablet:block" />
}

function GuestPicker({ adults, onChange, onDone }: { adults: number; onChange: (n: number) => void; onDone: () => void }) {
  const { minAdults, maxAdults } = booking
  return (
    <div>
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="text-[15px] font-normal">Adults</p>
          <p className="text-[13px] text-forest/65">Ages 18+</p>
        </div>
        <div className="flex items-center gap-4" role="group" aria-label="Number of adults">
          <StepButton label="Remove an adult" disabled={adults <= minAdults} onClick={() => onChange(adults - 1)}>
            <Minus size={16} strokeWidth={1.5} />
          </StepButton>
          <output aria-live="polite" className="w-4 text-center text-[15px] font-normal">
            {adults}
          </output>
          <StepButton label="Add an adult" disabled={adults >= maxAdults} onClick={() => onChange(adults + 1)}>
            <Plus size={16} strokeWidth={1.5} />
          </StepButton>
        </div>
      </div>
      <p className="mt-4 border-t border-forest/10 pt-4 text-[13px] leading-[1.5] text-forest/70">
        The cabin welcomes up to {maxAdults} adults. Infants, guests under 18 and pets can't currently be accommodated.
      </p>
      <button
        type="button"
        onClick={onDone}
        className="mt-4 h-11 w-full rounded-full bg-forest text-[13px] font-normal text-mist transition-colors hover:bg-moss"
      >
        Done
      </button>
    </div>
  )
}

function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-9 w-9 place-items-center rounded-full border border-forest/25 transition-colors hover:border-forest disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  )
}

function PreviewNotice({ children }: { children: ReactNode }) {
  return (
    <div>
      <p className="inline-flex rounded-[44px] border border-forest/15 px-3 py-1 text-[11px] tracking-[0.08em] text-forest/70 uppercase">
        Website preview
      </p>
      <p className="mt-3 text-[15px] leading-[1.5] font-normal">{children}</p>
      <p className="mt-2 text-[13px] leading-[1.55] text-forest/70">
        Live availability isn't connected yet. Once the booking system is linked, this button will show real-time
        availability and rates for your dates.
      </p>
    </div>
  )
}



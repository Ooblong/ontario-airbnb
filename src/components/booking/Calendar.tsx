import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  MONTHS,
  WEEKDAYS_SHORT,
  addDays,
  addMonths,
  formatLong,
  fromISO,
  startOfMonth,
  toISO,
  type ISODate,
} from '../../lib/dates'

type Props = {
  today: ISODate
  checkIn: ISODate | null
  checkOut: ISODate | null
  /** Which date the next click sets. */
  selecting: 'checkIn' | 'checkOut'
  onSelect: (date: ISODate) => void
  /** Number of months shown side by side. */
  months: 1 | 2
}

/**
 * Accessible range calendar.
 * Keys: arrows (day/week), Home/End (week start/end), PageUp/PageDown (month),
 * Enter/Space (select). Past dates and invalid check-out dates are disabled.
 */
export function Calendar({ today, checkIn, checkOut, selecting, onSelect, months }: Props) {
  const firstSelectable = selecting === 'checkOut' && checkIn ? addDays(checkIn, 1) : today
  const initialFocus = (selecting === 'checkIn' ? checkIn : checkOut) ?? firstSelectable
  const [focused, setFocused] = useState<ISODate>(initialFocus < firstSelectable ? firstSelectable : initialFocus)
  const [viewMonth, setViewMonth] = useState<ISODate>(startOfMonth(focused))
  const [hovered, setHovered] = useState<ISODate | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const shouldFocus = useRef(false)

  const isDisabled = (d: ISODate) => d < firstSelectable

  // Keep the focused day visible.
  useEffect(() => {
    const lastVisible = addMonths(viewMonth, months - 1)
    if (focused < viewMonth) setViewMonth(startOfMonth(focused))
    else if (startOfMonth(focused) > lastVisible) setViewMonth(addMonths(startOfMonth(focused), -(months - 1)))
  }, [focused, viewMonth, months])

  // Move DOM focus after keyboard navigation.
  useEffect(() => {
    if (!shouldFocus.current) return
    shouldFocus.current = false
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)?.focus({ preventScroll: true })
  })

  // Focus the active day when the calendar opens.
  useEffect(() => {
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)?.focus({ preventScroll: true })
  }, [])

  const canGoBack = viewMonth > startOfMonth(today)

  const shiftView = (delta: number) => {
    const nextView = addMonths(viewMonth, delta)
    setViewMonth(nextView)
    setFocused(nextView < firstSelectable ? firstSelectable : nextView)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = fromISO(focused)
    let next: ISODate | null = null
    switch (e.key) {
      case 'ArrowLeft': next = addDays(focused, -1); break
      case 'ArrowRight': next = addDays(focused, 1); break
      case 'ArrowUp': next = addDays(focused, -7); break
      case 'ArrowDown': next = addDays(focused, 7); break
      case 'Home': next = addDays(focused, -d.getDay()); break
      case 'End': next = addDays(focused, 6 - d.getDay()); break
      case 'PageUp': next = addMonths(focused, -1); break
      case 'PageDown': next = addMonths(focused, 1); break
      default: return
    }
    e.preventDefault()
    if (next < firstSelectable) next = firstSelectable
    shouldFocus.current = true
    setFocused(next)
  }

  const rangeEnd = checkOut ?? (selecting === 'checkOut' && checkIn && hovered && hovered > checkIn ? hovered : null)

  const monthsToShow = useMemo(
    () => Array.from({ length: months }, (_, i) => addMonths(viewMonth, i)),
    [viewMonth, months],
  )

  return (
    <div className="select-none">
      <div className="relative">
        <button
          type="button"
          onClick={() => shiftView(-1)}
          disabled={!canGoBack}
          aria-label="Previous month"
          className="absolute top-0 left-0 grid h-9 w-9 place-items-center rounded-full text-forest transition-colors hover:bg-forest/5 disabled:pointer-events-none disabled:opacity-25"
        >
          <ChevronLeft size={18} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => shiftView(1)}
          aria-label="Next month"
          className="absolute top-0 right-0 grid h-9 w-9 place-items-center rounded-full text-forest transition-colors hover:bg-forest/5"
        >
          <ChevronRight size={18} strokeWidth={1.5} />
        </button>

        <div ref={gridRef} onKeyDown={onKeyDown} className="flex gap-8" onMouseLeave={() => setHovered(null)}>
          {monthsToShow.map((month) => (
            <MonthGrid
              key={month}
              month={month}
              today={today}
              focused={focused}
              checkIn={checkIn}
              rangeEnd={rangeEnd}
              isDisabled={isDisabled}
              onPick={(d) => {
                setFocused(d)
                onSelect(d)
              }}
              onHover={setHovered}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

type GridProps = {
  month: ISODate
  today: ISODate
  focused: ISODate
  checkIn: ISODate | null
  rangeEnd: ISODate | null
  isDisabled: (d: ISODate) => boolean
  onPick: (d: ISODate) => void
  onHover: (d: ISODate | null) => void
}

function MonthGrid({ month, today, focused, checkIn, rangeEnd, isDisabled, onPick, onHover }: GridProps) {
  const first = fromISO(month)
  const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const lead = first.getDay()
  const cells: (ISODate | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => toISO(new Date(first.getFullYear(), first.getMonth(), i + 1))),
  ]
  while (cells.length % 7) cells.push(null)
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
  const label = `${MONTHS[first.getMonth()]} ${first.getFullYear()}`

  return (
    <div className="w-[266px] max-w-full">
      <p className="flex h-9 items-center justify-center text-[14px] font-normal text-forest" aria-live="polite">
        {label}
      </p>
      <table role="grid" aria-label={label} className="mt-2 w-full border-collapse">
        <thead>
          <tr>
            {WEEKDAYS_SHORT.map((w) => (
              <th
                key={w}
                scope="col"
                abbr={w}
                className="h-8 text-[11px] font-normal tracking-[0.08em] text-forest/55 uppercase"
              >
                {w.slice(0, 2)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wi) => (
            <tr key={wi}>
              {week.map((d, di) => {
                if (!d) return <td key={di} />
                const disabled = isDisabled(d)
                const isStart = d === checkIn
                const isEnd = d === rangeEnd
                const inRange = !!checkIn && !!rangeEnd && d > checkIn && d < rangeEnd
                const selected = isStart || isEnd
                return (
                  <td
                    key={di}
                    className={`p-0 ${inRange ? 'bg-forest/[0.07]' : ''} ${
                      isStart && rangeEnd ? 'rounded-l-full bg-forest/[0.07]' : ''
                    } ${isEnd && checkIn ? 'rounded-r-full bg-forest/[0.07]' : ''}`}
                  >
                    <button
                      type="button"
                      data-date={d}
                      tabIndex={d === focused ? 0 : -1}
                      disabled={disabled}
                      aria-disabled={disabled}
                      aria-pressed={selected}
                      aria-label={`${formatLong(d)}${isStart ? ', check-in' : ''}${isEnd ? ', check-out' : ''}${
                        disabled ? ', unavailable to select' : ''
                      }`}
                      onClick={() => onPick(d)}
                      onMouseEnter={() => !disabled && onHover(d)}
                      className={`mx-auto grid h-[38px] w-[38px] place-items-center rounded-full text-[14px] transition-colors duration-200 ${
                        selected
                          ? 'bg-forest font-normal text-mist'
                          : disabled
                            ? 'cursor-not-allowed text-forest/25 line-through decoration-forest/20'
                            : 'text-forest hover:bg-forest/10'
                      } ${d === today && !selected ? 'font-medium underline decoration-1 underline-offset-4' : ''}`}
                    >
                      {fromISO(d).getDate()}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * Date helpers working on local calendar days as 'YYYY-MM-DD' strings,
 * which avoids timezone drift when sending dates to a booking engine.
 */
export type ISODate = string

const pad = (n: number) => String(n).padStart(2, '0')

export const toISO = (d: Date): ISODate => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const fromISO = (iso: ISODate): Date => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const todayISO = (): ISODate => toISO(new Date())

export const addDays = (iso: ISODate, days: number): ISODate => {
  const d = fromISO(iso)
  d.setDate(d.getDate() + days)
  return toISO(d)
}

export const addMonths = (iso: ISODate, months: number): ISODate => {
  const d = fromISO(iso)
  const day = d.getDate()
  d.setDate(1)
  d.setMonth(d.getMonth() + months)
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
  d.setDate(Math.min(day, last))
  return toISO(d)
}

/** First day of the month containing `iso`. */
export const startOfMonth = (iso: ISODate): ISODate => {
  const d = fromISO(iso)
  return toISO(new Date(d.getFullYear(), d.getMonth(), 1))
}

export const nightsBetween = (a: ISODate, b: ISODate) =>
  Math.round((fromISO(b).getTime() - fromISO(a).getTime()) / 86_400_000)

export const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/** "Fri 12 Dec" — matches the reference booking bar's value format. */
export const formatShort = (iso: ISODate) => {
  const d = fromISO(iso)
  return `${WEEKDAYS_SHORT[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`
}

/** "Friday, 12 December 2026" — for screen readers. */
export const formatLong = (iso: ISODate) => {
  const d = fromISO(iso)
  const weekday = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()]
  return `${weekday}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

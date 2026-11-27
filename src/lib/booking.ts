import { booking } from '../content/property'
import type { ISODate } from './dates'

export type AvailabilityRequest = {
  checkIn: ISODate
  checkOut: ISODate
  adults: number
}

export type AvailabilityResult =
  | { kind: 'redirect'; url: string }
  /** No booking engine connected yet — the UI shows a "Preview only" notice. */
  | { kind: 'preview' }

/**
 * Integration point for an external booking engine / PMS.
 *
 * When `booking.engineUrl` is set in src/content/property.ts, the guest is sent
 * there with the selected dates. Adjust the parameter names to match the chosen
 * engine. Nothing here fabricates availability, rates or confirmations.
 */
export function requestAvailability(req: AvailabilityRequest): AvailabilityResult {
  if (!booking.engineUrl) return { kind: 'preview' }
  const url = new URL(booking.engineUrl)
  url.searchParams.set('checkin', req.checkIn)
  url.searchParams.set('checkout', req.checkOut)
  url.searchParams.set('adults', String(req.adults))
  return { kind: 'redirect', url: url.toString() }
}

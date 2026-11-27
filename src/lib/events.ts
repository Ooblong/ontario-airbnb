/** Fired by any "Book a stay" button: scrolls to the booking bar and opens the check-in calendar. */
export const OPEN_BOOKING_EVENT = 'booking:open'

export const openBooking = () => window.dispatchEvent(new Event(OPEN_BOOKING_EVENT))

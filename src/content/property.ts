/**
 * Single source of truth for property facts.
 *
 * Everything here comes from the supplied Airbnb listing snapshot and the
 * client brief. Do NOT add facts that have not been confirmed by the hosts.
 * Items marked TODO are pending confirmation.
 */

export const brand = {
  /** Confirmed by the client 2026-11-27 (was Between Pines). */
  name: 'On Cabin Time',
  /** PLACEHOLDER — set to an image path (e.g. '/images/brand/logo.svg') once a logo exists. */
  logoSrc: null as string | null,
  isPlaceholder: false,
}

export const property = {
  listingTitle: 'Cozy & Peaceful Cabin for 2 | Sauna + Cold Plunge',
  type: 'Private Scandinavian inspired cabin',
  location: {
    locality: 'Faraday',
    region: 'Ontario',
    country: 'Canada',
    display: 'Faraday, Ontario',
    /** The exact address and map pin are shared only after booking. */
    exactAddressPublic: false,
  },
  hosts: ['Tiffany', 'Amar'],
  specs: {
    sizeSqFt: 439,
    acres: 2,
    maxGuests: 2,
    bedrooms: 1,
    beds: '1 queen bed',
    bathrooms: 1,
  },
  checkIn: '3:00 pm',
  checkOut: '11:00 am',
  airbnbUrl: 'https://www.airbnb.ca/rooms/1660223991650700937',
}

/** Snapshot from the supplied Airbnb listing. Update figures here only. */
export const socialProof = {
  rating: 5.0,
  reviewCount: 28,
  guestFavourite: true,
  topPercent: 10,
  superhost: 'Tiffany',
  responseRate: 100,
  responseTime: 'within an hour',
  source: 'Airbnb',
}

/** Genuine review excerpts (all five-star), wording unchanged. */
export const reviews = [
  { name: 'Erini', from: 'Toronto, Canada', quote: 'The most perfect stay. Even more beautiful in real life!' },
  { name: 'Kimberley', from: 'Toronto, Canada', quote: 'Tucked away in a quiet, wooded area is this cozy oasis.' },
  {
    name: 'Noah',
    from: 'Ottawa, Canada',
    quote:
      'To start off, the home itself is absolutely gorgeous. The vibe is so perfectly curated and every little thing is thought out.',
  },
  { name: 'Anna', from: 'Toronto, Canada', quote: "Absolutely loved staying at Tiffany's. It's beautiful and peaceful." },
  { name: 'Tyler', from: 'Kingston, Canada', quote: 'We loved the feeling of being in the woods with the fire place crackling.' },
] as const

/**
 * Short excerpts of the reviews above for the floating-quotes section.
 * Wording is unchanged; "…" marks where a sentence was shortened.
 */
export const reviewExcerpts = [
  { name: 'Erini', text: 'The most perfect stay.' },
  { name: 'Anna', text: "It's beautiful and peaceful." },
  { name: 'Noah', text: '…every little thing is thought out.' },
  { name: 'Kimberley', text: '…this cozy oasis.' },
] as const

/** Booking engine integration. Set `engineUrl` once a PMS / booking engine is chosen. */
export const booking = {
  engineUrl: null as string | null,
  minAdults: 1,
  maxAdults: 2,
}

/**
 * Guest FAQ — answers come only from the client brief (section 11). Do not add cancellation
 * terms, deposits, fees or prices here until the hosts confirm them.
 */
export const faqs = [
  { q: 'What time is check-in and checkout?', a: 'Check-in is after 3:00 pm. Checkout is before 11:00 am.' },
  { q: 'How do I get into the cabin?', a: 'You’ll receive a unique smart lock access code before check-in.' },
  { q: 'How many guests can stay?', a: 'The cabin accommodates a maximum of two adults.' },
  { q: 'Are children or pets allowed?', a: 'The cabin can’t currently accommodate infants, guests under 18 or pets.' },
  { q: 'Is the sauna private?', a: 'Yes. Guests have private access to the wood barrel sauna.' },
  // TODO(hosts): add operating months once confirmed — the brief says not to state them yet.
  { q: 'Is the cold plunge available all year?', a: 'The cold plunge is seasonal.' },
  {
    q: 'Is firewood provided?',
    a: 'Yes. Please bring a little kindling or collect some from the property, and follow local fire safety regulations.',
  },
  {
    q: 'Is an Ontario Parks pass included?',
    a: 'Yes. You’re welcome to use the complimentary pass during your stay. Please register your vehicle at the park office and return the pass before you leave. The replacement cost is $115 CAD.',
  },
  {
    q: 'Can the cabin be used for events or commercial activities?',
    a: 'Commercial and event use must be discussed with the hosts beforehand.',
  },
  { q: 'Do I need a vehicle?', a: 'Yes. Winter tyres are highly recommended between November and March.' },
  { q: 'How is waste handled?', a: 'Please take your rubbish and recycling with you when you leave. Bags are provided.' },
  {
    q: 'What safety features are there?',
    a: 'The cabin has exterior security cameras, a carbon monoxide alarm and a smoke alarm.',
  },
] as const

/**
 * Direct contact details. None were supplied in the brief, so these stay null and the
 * Contact section hides those rows. Fill in once the hosts confirm them.
 * `formEndpoint`: where the contact form should POST (e.g. a Formspree / PMS inbox URL).
 * While null, the form is a clearly labelled preview and sends nothing.
 */
export const contact = {
  email: null as string | null,
  phone: null as string | null,
  formEndpoint: null as string | null,
}

/**
 * Central image registry.
 *
 * Photos come from the hosts' Airbnb listing (downloaded 2026-11-26 at the
 * client's request) and live in /public/images/listing/. To swap a photo,
 * replace the file or change `src` here. If `src` is null, the site shows a
 * clearly labelled placeholder at the same size and position.
 */

export type ImageAsset = {
  /** Path under /public. null = placeholder. */
  src: string | null
  /** Optional smaller versions for responsive loading: [path, width]. */
  srcSet?: [string, number][]
  alt: string
  /** What the photo should show — displayed on the placeholder. */
  brief: string
  /** Suggested filename for the real photo. */
  suggestedFile: string
  /** Aspect ratio (width / height). */
  aspect: string
  /** CSS object-position, to keep the subject in frame when cropped. */
  focus?: string
}

const dir = '/images/listing'

/**
 * Every listing photo, catalogued. `hostCaption` is the hosts' own Airbnb
 * caption, where one exists.
 * `needsConfirmation` = the photo shows something that isn't on the verified
 * amenity list (PROJECT.md), so don't use it until the hosts confirm.
 */
export const library = {
  exteriorSummerPines: { file: 'exterior-summer-pines.jpg', orientation: 'landscape', subject: 'Cabin, deck and fire pit among tall pines (summer)', hostCaption: 'A peaceful, romantic getaway for couples looking to slow down, cozy up, and connect with the present moment.' },
  exteriorWinterFront: { file: 'exterior-winter-front.jpg', orientation: 'landscape', subject: 'Cabin front in snow, floor-to-ceiling windows', hostCaption: 'Your cozy winter escape for two in a modern cabin. Floor-to-ceiling windows bring the snowy forest into view while you unwind together.' },
  cabinClearingWide: { file: 'cabin-clearing-wide.jpg', orientation: 'landscape', subject: 'Wide view of the cabin in its forest clearing' },
  exteriorBlackCladding: { file: 'exterior-black-cladding.jpg', orientation: 'landscape', subject: 'Black-clad side of the cabin among trees' },
  fireplaceWinterView: { file: 'fireplace-winter-view.jpg', orientation: 'portrait', subject: 'Indoor fireplace with snowy forest beyond', hostCaption: 'Stay warm by the fire as winter settles outside. Bring a book, pour something warm, and give yourself permission to do very little.' },
  woodFireplaceInterior: { file: 'wood-fireplace-interior.jpg', orientation: 'portrait', subject: 'Fireplace inside by the windows' },
  diningByFireplace: { file: 'dining-by-fireplace.jpg', orientation: 'portrait', subject: 'Dining table beside the fireplace', hostCaption: 'Dine in comfort beside the ambient glow of the indoor fireplace which activates effortlessly by the flick of a switch!' },
  livingRoomSofa: { file: 'living-room-sofa.jpg', orientation: 'portrait', subject: 'Living area sofa and windows' },
  kitchenetteDetail: { file: 'kitchenette-detail.jpg', orientation: 'portrait', subject: 'Kitchenette counter and stovetop', hostCaption: 'A *chef’s kiss* kitchenette equipped with all the essentials for an enjoyable cooking experience.' },
  kitchenetteWide: { file: 'kitchenette-wide.jpg', orientation: 'portrait', subject: 'Kitchenette and living space' },
  shelfDetail: { file: 'shelf-detail.jpg', orientation: 'portrait', subject: 'Light wood shelf styling detail' },
  queenBedEndy: { file: 'queen-bed-endy.jpg', orientation: 'landscape', subject: 'Queen bed with organic linens', hostCaption: 'A plush queen bed with Endy mattress to lull you into the most peaceful, dreamy sleep.' },
  bedroomWindow: { file: 'bedroom-window.jpg', orientation: 'portrait', subject: 'Bedroom with forest window' },
  bathroomRainShower: { file: 'bathroom-rain-shower.jpg', orientation: 'portrait', subject: 'Bathroom with standing rain shower', hostCaption: 'Relax with a standing rain shower that provides a steamy, spa-like experience. There is also bathroom floor heating available to make your winter stay extra cozy.' },
  washerDryerRobes: { file: 'washer-dryer-robes.jpg', orientation: 'portrait', subject: 'Washer, dryer and bathrobes' },
  saunaSummerPines: { file: 'sauna-summer-pines.jpg', orientation: 'landscape', subject: 'Wood barrel sauna among pines (summer)' },
  saunaWinterForest: { file: 'sauna-winter-forest.jpg', orientation: 'portrait', subject: 'Wood barrel sauna in snowy forest', hostCaption: 'A winter wonderland right outside your door. Warm up in the private wood-fired sauna, surrounded by snow-covered trees.' },
  saunaWinterDoorway: { file: 'sauna-winter-doorway.jpg', orientation: 'portrait', subject: 'Sauna seen past the cabin in winter' },
  saunaCoupleSummer: { file: 'sauna-couple-summer.jpg', orientation: 'portrait', subject: 'Couple relaxing in the sauna' },
  coupleOnDeck: { file: 'couple-on-deck.jpg', orientation: 'landscape', subject: 'Couple sharing a drink on the deck' },
  firePitAdirondackChairs: { file: 'fire-pit-adirondack-chairs.jpg', orientation: 'landscape', subject: 'Fire pit with Adirondack chairs' },
  picnicTablePines: { file: 'picnic-table-pines.jpg', orientation: 'portrait', subject: 'Picnic table among the pines' },
  forestGoldenLight: { file: 'forest-golden-light.jpg', orientation: 'portrait', subject: 'Pine forest in golden light' },
  outdoorDiningStringLights: { file: 'outdoor-dining-string-lights.jpg', orientation: 'portrait', subject: 'Outdoor dining under string lights', hostCaption: 'Or barbecue your favourite dish and enjoy outdoor dining under the twinkly romantic string lights.', needsConfirmation: 'Barbecue is not on the verified amenity list' },
  outdoorLoungePortrait: { file: 'outdoor-lounge-portrait.jpg', orientation: 'portrait', subject: 'Covered outdoor lounge', hostCaption: 'From May through October, enjoy cozy evening movies under the stars in our outdoor lounge with a smart projector screen.', needsConfirmation: 'Outdoor projector lounge is not on the verified amenity list' },
  outdoorLoungeLandscape: { file: 'outdoor-lounge-landscape.jpg', orientation: 'landscape', subject: 'Covered outdoor lounge (wide)', needsConfirmation: 'Outdoor projector lounge is not on the verified amenity list' },
  yogaOnDeck: { file: 'yoga-on-deck.jpg', orientation: 'portrait', subject: 'Yoga on the deck', hostCaption: 'Start your day with a refreshing yoga session amidst the pines using our provided mats and blocks', needsConfirmation: 'Yoga mats and blocks are not on the verified amenity list' },
  foodBoardDetail: { file: 'food-board-detail.jpg', orientation: 'landscape', subject: 'Food board styling detail', needsConfirmation: 'Could suggest food is provided' },
} as const satisfies Record<
  string,
  { file: string; orientation: 'landscape' | 'portrait'; subject: string; hostCaption?: string; needsConfirmation?: string }
>

/**
 * ⚠ TEMPORARY PLACEHOLDERS — portraits from the Cabana Mountain Framer template,
 * used at the client's request (2026-11-26) for the quote avatars. They are NOT
 * the actual reviewers. Replace before launch with the guests' own photos (with
 * their permission) or set to null to fall back to initials.
 */
export const placeholderReviewerAvatars: Record<string, string | null> = {
  Erini: '/images/placeholder/template-avatar-1.jpg',
  Noah: '/images/placeholder/template-avatar-2.jpg',
  Anna: '/images/placeholder/template-avatar-3.jpg',
  Kimberley: '/images/placeholder/template-avatar-4.jpg',
  Tyler: '/images/placeholder/template-avatar-5.jpg',
}

/** Builds a responsive asset from a listing photo that has -720 / -1440 copies. */
const photo = (name: string, alt: string, focus?: string): ImageAsset => ({
  src: `${dir}/${name}-1440.jpg`,
  srcSet: [
    [`${dir}/${name}-720.jpg`, 720],
    [`${dir}/${name}-1440.jpg`, 1440],
  ],
  alt,
  brief: alt,
  suggestedFile: `${dir}/${name}.jpg`,
  aspect: '680 / 420',
  focus,
})

/** Images placed in the site's sections. */
export const images = {
  aboutSlowMornings: photo('queen-bed-endy', 'Queen bed with soft linens and a knit throw', '50% 55%'),
  aboutSaunaRitual: photo('sauna-couple-summer', 'Two guests relaxing in the wood barrel sauna among the pines', '50% 62%'),
  aboutSimplicity: photo('living-room-sofa', 'Living area with a soft grey sofa beside floor-to-ceiling windows', '50% 60%'),
  aboutTimeTogether: photo('couple-on-deck', 'Two guests sharing a drink on the cabin deck', '50% 55%'),
  experienceEvenings: photo('dining-by-fireplace', 'A table for two beside the glowing indoor fireplace', '50% 60%'),
  experienceWinter: photo('sauna-winter-forest', 'The wood barrel sauna among snow-covered pines', '50% 70%'),
  experienceExplore: photo('forest-golden-light', 'Tall pines lit by golden late-day sun', '50% 50%'),
  quotesFirePit: {
    src: `${dir}/fire-pit-adirondack-chairs-720.jpg`,
    alt: 'Adirondack chairs around the fire pit among the pines',
    brief: 'Fire pit with Adirondack chairs',
    suggestedFile: `${dir}/fire-pit-adirondack-chairs.jpg`,
    aspect: '405 / 277',
  },
  quotesClearing: {
    src: `${dir}/cabin-clearing-wide-720.jpg`,
    alt: 'The cabin seen from across its forest clearing',
    brief: 'Cabin in its clearing',
    suggestedFile: `${dir}/cabin-clearing-wide.jpg`,
    aspect: '323 / 221',
  },
  cabinExterior:photo('exterior-winter-front', 'The cabin in winter, its floor-to-ceiling windows framed by snowy pines', '38% 50%'),
  cabinInterior: photo('fireplace-winter-view', 'The indoor fireplace glowing beside a window onto the snowy forest', '50% 50%'),

  hero: {
    src: `${dir}/exterior-summer-pines.jpg`,
    srcSet: [
      [`${dir}/exterior-summer-pines-720.jpg`, 720],
      [`${dir}/exterior-summer-pines-1440.jpg`, 1440],
      [`${dir}/exterior-summer-pines.jpg`, 2560],
    ],
    alt: 'The cabin, its deck and fire pit, surrounded by tall pines',
    brief: 'Hero — wide exterior of the cabin among the pines',
    suggestedFile: `${dir}/exterior-summer-pines.jpg`,
    aspect: '3 / 2',
    focus: '42% 60%',
  },
} satisfies Record<string, ImageAsset>

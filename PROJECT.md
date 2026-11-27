# Direct booking website — Scandinavian cabin retreat, Faraday, Ontario

Living record of requirements, reference analysis, decisions and progress.
Update this file at the end of every phase.

## 1. Ground rules (from the brief)

- **Primary reference = design blueprint:** https://cabanamountain.framer.website/ — follow its structure, type, colour, spacing and motion. No new creative direction.
- **Secondary reference = hero booking bar only:** https://coral-flows-671574.framer.app/
- Build **one section at a time**; stop for approval after each. Don't redesign approved sections.
- No invented facts, amenities, prices, policies, availability, confirmations or payments.
- Photos: the hosts' Airbnb listing photos, downloaded 2026-11-26 at the client's request → `public/images/listing/` (28 files, catalogued in `src/content/images.ts → library`). No fictional or reference-template photography.
- Brand name: **On Cabin Time** (confirmed 2026-11-27; was "Between Pines" from 2026-11-26). Logo is still a text wordmark (`src/content/property.ts → brand.logoSrc`).
- Canadian English. Tone: warm, peaceful, intentional, understated.
- Exact address / map pin never published.

## 2. Tech stack

Empty folder at start → React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Lucide.
Fonts self-hosted via `@fontsource` (Poppins, Instrument Serif, DM Serif Display) — no external font requests, less layout shift.

| Command | Purpose |
| --- | --- |
| `npm run dev` | dev server |
| `npm run build` | type check + production build |
| `npm run typecheck` | type check only |

## 3. Primary reference analysis (Cabana Mountain)

### Section order (top to bottom)
1. **Navigation** (fixed)
2. **Hero** — full-height photo, tag pill, big headline with italic serif accent, subline, avatar stack + "most popular Airbnb stays" line
3. **Intro statement** — tag pill left, large 2-tone statement right + small paragraph (same dark-green block as hero)
4. **About** — "More than just a place to stay": 4 features (nature connection, exclusive experiences, comfort & design, memorable moments) + sticky horizontal-scroll gallery
5. **Accommodations** — "Unique stay experiences": cabin cards with guests, 4 bullet features, price, Book a stay
6. **"A lasting experience"** — short guest quotes over imagery
7. **Events** — "A perfect setting to celebrate": 3 cards (weddings, retreats, photoshoots)
8. **Testimonials** — "Reflections from our guests"
9. **FAQ** — accordion
10. **Contact** — "Get in touch": email / phone / address + form
11. **Footer** — links, large wordmark, tagline

### Design tokens (measured at 1440px)
| Token | Value | Use |
| --- | --- | --- |
| `forest` | `#2B3329` | hero / dark sections, dark text |
| `moss` | `#34542C` | accent (button icon circle, mobile menu) |
| `mist` | `#EEF1ED` | light background, light buttons |
| `sage` | `#8E9F89` | hero subline, secondary text |
| `lichen` | `#C7CFC4` | tag pill text, muted light text |
| `ink` | `#2A3228` | small dark text |

**Typography**
- Body / UI / headings: **Poppins** (100–700). Nav 14px / 300 / -0.02em. Big headings weight 200–300, tight negative tracking (-0.02 to -0.04em).
- Accent words: **Instrument Serif italic** (e.g. "*in nature.*").
- Logo wordmark: **DM Serif Display** ~32px.
- Hero h1: desktop 80/88px w200 ls -0.02em; mobile 40px w100 lh 0.8, serif accent 48px.
- Hero subline: desktop 24/28.8px w300 ls -0.04em sage; mobile 18/21.6px.
- Tag pill: 14px w300 lichen, bg white/5, blur 2px, radius 44px, padding 4px 12px.

**Layout**
- Content width **1110px** centred (≈158px gutters at 1440). Mobile gutter 24px (nav 20px).
- Breakpoints (Framer): phone < 810, tablet 810–1199, desktop ≥ 1200 (we use 800 / 1200).
- Section vertical rhythm ~112px desktop / ~88px mobile.

**Components / interactions**
- Nav: transparent at top (white links, logo left, links + "Book a stay" right). On scroll it condenses into a centred **frosted pill** (889px, mist @ 60%, blur 5px, radius 50px, padding 16/16/16/26, forest text).
- Nav links: text "roll" hover (two stacked copies).
- "Book a stay": mist pill (radius 40, padding 8/8/8/16) + 24px moss circle with ↗ arrow.
- Mobile: 64px bar, logo + 2-line hamburger; menu drops down as a full-width **moss** panel with centred links and the Book button.
- Hero photo has a gradient overlay `rgba(43,51,41,.5) → #2B3329`, so it melts into the dark-green intro block.
- Motion: headline letters blur-and-rise in on load; later headings reveal word-by-word (opacity + blur 10px + 10px rise) on scroll; sticky horizontal scroll gallery in About.

## 4. Secondary reference — booking bar (Sidera)

- Sits inside the hero, **32px above the hero's bottom edge**, full content width, **72px tall pill** (radius 999).
- Translucent light background (~92% opacity), padding 0 14px 0 40px, gap 28px.
- Three fields (Arrive / Depart / Guests), each: tiny uppercase label (11px, +0.08em) over a 15px/500 value; 1px × 32px dividers at 18% opacity.
- Dark pill CTA on the right (44px tall, padding 0 24px, 13px/500 text, "Check availability →").
- Mobile: becomes a stacked card (radius 28, padding 22, gap 16) with full-width CTA.
- The reference fields are static visuals — interaction design is ours.

### Adaptation to the primary template
- Colours/typography swapped to Cabana tokens: mist background, Poppins labels/values, forest CTA with the moss-circle arrow used by "Book a stay".
- Width aligned to the 1110px content grid (instead of Sidera's 1280px) so it lines up with the hero text.
- Fields: Check-in, Check-out, Guests (1–2 adults), Check availability.

## 5. Booking interface behaviour

- Custom accessible calendar popover (no date library): past dates disabled; check-out must be after check-in; arrow keys / PageUp / PageDown / Home / End / Enter / Escape supported.
- Guests stepper limited to 1–2 adults (from `booking` config).
- Submit validates, then: if `booking.engineUrl` is set → redirect with `checkin`, `checkout`, `adults` query params; otherwise shows a **"Preview only"** notice (no availability, price or confirmation is shown).
- Integration point: `src/lib/booking.ts`.

## 6. Content & assets

- All facts: `src/content/property.ts` (brand, specs, social proof snapshot, reviews, booking config).
- All images: `src/content/images.ts` — each slot has a brief, suggested filename and aspect; `src: null` shows a labelled placeholder.
- Navigation: `src/content/navigation.ts`.

## 7. Implementation order

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | Reference analysis, setup, tokens, this file | ✅ Done |
| 1 | Global styles, navigation, hero, booking bar | ✅ Approved |
| 2 | Intro statement | ✅ Approved |
| 3 | About (features + gallery) — slow mornings, nature, Scandinavian simplicity | ✅ Approved |
| 4 | Accommodations → "The Cabin" (two cards: The Cabin + Inside; no price) | ✅ Approved |
| 5 | "A lasting experience" → "Stays worth remembering" (genuine review excerpts) | ✅ Approved |
| 6 | Events → Experiences (cosy evenings, winter warmth, exploring Ontario) | ✅ Approved |
| 7 | Testimonials → genuine Airbnb reviews | ✅ Approved |
| 8 | FAQ | ✅ Approved |
| 9 | Contact / location (no exact address) + Meet the hosts placement TBD | ✅ Approved |
| 10 | Footer | ✅ Approved |
| 11 | Final full review | ✅ Done 2026-11-27 |

## 8. Decisions log

- **Hero copy:** tag "REST. BREATHE. RECONNECT."; headline "A quiet cabin among *the pines.*"; subline mentions Faraday, sauna and seasonal cold plunge.
- **Hero social proof:** reference uses guest photo avatars; we have no guest photos, so the stack shows initials of the five real reviewers + "+23" (28 reviews total) next to "Rated 5.0 by 28 guests — an Airbnb Guest Favourite."
- **Nav labels:** Home · About · The Cabin · Experiences · Contact (adapted from Home · About Cabana · Accommodations · Events · Contact).
- **"Book a stay"** scrolls to the booking bar and opens the check-in calendar.
- Below the hero, a temporary, clearly-labelled block stands in for unbuilt sections (so anchors and scroll state can be tested). Remove as sections land.

## 9. Progress log

### Phase 1 — Navigation, hero, booking bar (2026-11-26) — approved
- Checked at 1440×900, 900×1000 and 375×812. No horizontal overflow, no runtime console errors, `npm run build` passes.
- Verified: past dates disabled; check-out must be after check-in; cross-month stays; guests limited to 1–2; preview notice on submit; Escape / click-outside close; mobile menu + bottom-sheet calendar; all nav anchors resolve.
- Calendar shows 2 months from 992px, 1 month below. Phone uses a bottom sheet (rendered at page level).
- Files: `index.html`, `src/main.tsx`, `src/index.css`, `src/App.tsx`, `src/content/{property,images,navigation}.ts`, `src/lib/{dates,booking,events,useMediaQuery}.ts`, `src/components/layout/Navigation.tsx`, `src/components/hero/{Hero,AnimatedHeading,SocialProof}.tsx`, `src/components/booking/{BookingBar,Calendar}.tsx`, `src/components/ui/{BrandMark,ArrowCircle,BookStayButton,ImageSlot}.tsx`.
- To revisit in the final phase: JS bundle is ~127 kB gzipped (Framer Motion); can trim with `LazyMotion` if needed.

## 10. Open questions for the client

- Logo (brand name confirmed: On Cabin Time).
- Booking engine / PMS to connect.
- Cold plunge season dates.
- Confirm before use: photos showing a barbecue, outdoor projector lounge, yoga mats and a food board (not on the verified amenity list — flagged `needsConfirmation` in `images.ts`).
- **Before launch:** replace the template portraits used as quote avatars (`placeholderReviewerAvatars`) — real guests' photos with their permission, or initials.

### Photos + brand (2026-11-26)
- Hero now uses `exterior-summer-pines.jpg` (cabin, deck and fire pit among pines), with 720 / 1440 / 2560px versions and a preload so it shows quickly.
- Brand name set to Between Pines (nav wordmark, page title, social preview title).

### Phase 2 — Intro statement (2026-11-26) — approved
- Reference: dark band under the hero. Desktop = tag pill left, 48px statement (Poppins 300, bold ending, lichen) right in a 792px column, 16px sage paragraph (462px) 32px below. Below 1200px it stacks, statement 32px. Letters blur in when scrolled into view.
- Ours: "Among 2 acres of red and white pines, Between Pines is made for **slow mornings and deep exhales.**" (3 lines on desktop, same as reference) + paragraph on 439 sq ft, windows, soft neutrals, light wood, sauna.
- Files: `src/components/intro/Intro.tsx` (new), `src/components/ui/TagPill.tsx` (new), `src/components/hero/AnimatedHeading.tsx` (now supports h2, bold parts, reveal-on-scroll), `src/components/hero/Hero.tsx` (seam fix), `src/App.tsx`.

### Hero photo visibility (2026-11-26, client request)
- Overlay lightened (top ~12–35% instead of 50%) so the cabin reads clearly; a darker wash sits only behind the text (left side on tablet/desktop, text band on phone) and the bottom still fades to solid forest into the intro.
- Hero subline colour changed from sage to lichen for legibility over the photo (deliberate deviation from the reference).

### Phase 3 — About (2026-11-26) — approved
- Reference: light mist section with soft sage side glows. Centred pill ("ABOUT CABANA", #666 text), Instrument Serif italic heading (48px desktop / 36px phone, black), 135px × 1px rule (#889883). Four cards: 680×420 photo (radius 8), moss serif italic title (32px; 24px phone) + 16px forest text (14px phone) side by side on desktop. Desktop: block pins at the top and the card row slides left as you scroll (~0.5px scroll per px of travel) until the last card meets the right edge. Phone: 2×2 grid, photos 163×174.
- Ours: pill "About the cabin", heading "Made for slowing down." Cards: Slow mornings (queen bed), Sauna & cold plunge (couple in barrel sauna), Scandinavian simplicity (sofa by the windows), Time together (couple on deck).
- Tablet (800–1199px) and reduced-motion users get the 2-column grid instead of the pinned slider.
- Files: `src/components/about/About.tsx` (new), `src/content/images.ts` (about photos + `photo()` helper), `src/App.tsx`. Added -720 / -1440 copies of the four photos.
- Hero social proof: client asked about guest profile photos; declined to use real guests' faces without their consent. Keeping reviewer initials (client chose this 2026-11-26). Real photos can be dropped in if the hosts get the guests' permission.

### Phase 4 — The Cabin (2026-11-26) — approved
- Reference ("Unique stay experiences"): intro (pill, 48px Poppins 300 heading with bold ending, 16px #666 paragraph), then large cards: 1px border, radius 24, padding 24/24/24/40; left column 415px (Instrument Serif italic 48px title, 24px #5D7656 subtitle, checklist with 29px sage-tint circles, "$ 699 / night" + white "Book a stay" pill); right photo 516×660, radius 16, soft shadow. Phone: photo on top, title 36px.
- Ours (one property, so the two cards split outside / inside):
  - **The Cabin** — winter exterior photo; guests/bedroom/bath, sauna + cold plunge, fireplace + fire pit + firewood, deck with twinkle lights, Ontario Parks pass; figure "439 sq ft on 2 acres".
  - **Inside** — fireplace-in-snow photo; Endy + organic cotton, kitchenette, heated floors + rain shower, washer/dryer/robes/eco products, Wi-Fi/workspace/central AC; figure "3:00 pm check-in".
  - No price shown (not confirmed). "Book a stay" opens the hero booking calendar.
- Files: `src/components/cabin/Cabin.tsx` (new), `src/content/images.ts`, `src/App.tsx`.

### Phase 5 — "Stays worth remembering" quotes (2026-11-26) — awaiting approval
- Reference ("A lasting experience"): 1355px-tall section; a 900px stage pins while you scroll. Centred 80px Poppins 300 heading; four short quotes (50px avatar, faint “ mark, 18px #666 text, 186px wide) and two rounded photos (radius 16, soft shadow) float at fixed spots and drift upward at different speeds, photos growing as they pass. Phone: 64px heading, quotes stacked around it, no photos.
- Ours: heading "Stays worth remembering". Quotes are verbatim excerpts (stored in `property.ts → reviewExcerpts`, "…" marks shortening): Erini "The most perfect stay.", Anna "It's beautiful and peaceful.", Noah "…every little thing is thought out.", Kimberley "…this cozy oasis." Each credited "Name · Airbnb review". Initials instead of guest photos (client decision). Photos: fire pit with Adirondack chairs, cabin in its clearing.
- Text sits above the photos so nothing gets covered. Phone heading 48px (so "remembering" fits). Reduced motion = no drift.
- Files: `src/components/quotes/Quotes.tsx` (new), `src/content/property.ts`, `src/content/images.ts`, `src/App.tsx`.
- Quote avatars (client request, 2026-11-26): now use the 4 portraits from the Cabana template's quotes section as **temporary placeholders** (`public/images/placeholder/template-avatar-1…4.jpg`, mapped in `images.ts → placeholderReviewerAvatars`). ⚠ These are not the real reviewers and belong to the template — **must be replaced before launch** (guests' own photos with permission) or set to null to fall back to initials. Hero avatar stack now uses the same placeholders (client request).
- **Revision (client feedback: "not like the template, missing images")** — the tablet/phone versions had been a stacked list without photos, which is what showed at the client's ~885px pane. Rebuilt as one floating stage at every size using the reference's per-breakpoint layouts: desktop 1200×900 stage (section 1355px), tablet 821×816 stage (section 1197px, 64px heading, both photos), phone 375×900 stage (48px heading, quotes only — the reference phone layout has no photos). Photos drift at the same speed as their neighbouring quote and sit in clear space; an automated scroll check confirms no photo ever overlaps quote or heading text at 1440px and 885px.
- **Thorough revision vs reference (2026-11-26)** — measured element positions in both sites at many scroll points and matched them:
  - Desktop: quotes match exactly at every sampled point; photos ride the page (not the pinned stage) at ~1.44px per px scrolled from 400px before the section reaches the top to 900px after, growing 0.6→1 / 0.7→1 — now within 4–18px of the reference throughout.
  - Tablet: reference keeps heading + quotes still while pinned; the two small photos (145×99, 160×110) sit in the page and scroll past. Ours now matches exactly; heading kept on one line (56px) like the reference so it clears the photos.
  - Phone: static quotes, no pinning, no photos — positions match exactly.
  - Heading reveal changed to word-by-word (reference), quote mark now the reference's 17×16 lichen SVG, quote text offset 12px.
  - Bug fix (site-wide): scroll animations were measured before the About slider finished sizing itself, leaving them ~650px out of sync. `src/lib/useScrollRemeasure.ts` re-measures whenever the page height changes.

### About section revision vs reference (2026-11-26, client feedback)
- Main mismatch: from 800px up the reference uses the pinned sideways slider (ours switched to a 2×2 grid below 1200px — which is what the client saw at ~885px). Now pinned from 800px; phones keep the 2×2 grid (matches reference).
- Tablet slider cards: 680×539 photos, 26px titles, title + text side by side; column 135px narrower than the viewport (reference). Desktop cards unchanged (680×420, 32px titles).
- Slider timing now sampled from the reference: pinned for 861px of scroll; row slides ~2.375px per px scrolled, starting ~21px before the pin (desktop) / ~77px into it (tablet), stopping after 1878px of travel. Desktop positions now match the reference within 0–17px at every sampled point; tablet within 1–8px.
- Slider now reads the page scroll position directly (re-measured on resize / height changes) instead of section progress, so its timing no longer depends on the pinned block's height.
- Grid fallback (phones, reduced motion) uses its own stacked card layout.
- Files: `src/components/about/About.tsx`.
- **Slider smoothness (client: "not as butter smooth")** — investigated the template: its custom code calls `new Lenis()` but the Lenis library is never loaded, so Lenis is not active (no page-wide smooth scroll). The smooth feel comes from Framer's spring smoothing on the scroll-linked transform (measured: no overshoot, ~50% of a jump in 180ms, settled by ~450ms). Added a matching critically damped spring to our slider (`useSpring`, stiffness 140 / damping 23.7). No Lenis added — it would change scrolling for the whole page, which the template doesn't do.

### Navigation tweak (2026-11-26, client request)
- Scrolled navbar: briefly tried 16px corners, then reverted to the reference pill (50px) at client request, and made slightly slimmer: 64px tall instead of 72px (padding 12px top/bottom/right instead of 16px). Deliberate deviation from the reference.
- Quotes section drift (quotes + photos, position and growth) now uses the same scroll-smoothing spring. Spring settings live in one place: `src/lib/motion.ts → SCROLL_SPRING` (used by About and Quotes). Settled positions unchanged and still match the reference.

### Phase 6 — Experiences (2026-11-26) — awaiting approval
- Reference ("Events" — "A perfect setting to celebrate"): mist section, 88px top/bottom padding. Header: pill + 48px Poppins 300 heading with bold ending (555px), small "View all experiences" text link bottom-right. Three cards (359px, 16px gaps): 267px photo radius 16, 24px title (black), 16px #5D7656 subtitle, 24px lichen circle with black arrow. Tablet: three across at 252px with 32px gaps, 20px titles, 32px heading, 48px header→cards gap. Phone: stacked cards (327px), link under the heading.
- Ours: pill "Experiences"; heading "Slow days, cosy evenings and **Ontario on your doorstep.**"; link "Check availability" (opens the booking calendar — no separate experiences page exists). Cards (brief themes not already in About):
  - Cosy evenings — "by the fireplace or the fire pit" (dining-by-fireplace) → #cabin
  - Winter warmth — "the sauna among snow-covered pines" (sauna-winter-forest; hosts' own caption theme) → #about
  - Exploring Ontario — "lakes, trails and provincial parks nearby" (forest-golden-light) → #contact (location section, coming)
- Measured against the reference at 1440 / 900 / 375: card positions, widths, photo heights and heading sizes match; only text-driven differences (link width, heading line count on phone).
- Light pills (About, The Cabin, Experiences) now 28px tall like the reference (border included).
- Files: `src/components/experiences/Experiences.tsx` (new), `src/content/images.ts`, `src/App.tsx`.

### Mobile consistency pass (2026-11-26, client request)
Measured every section at 375px in both sites and aligned ours:
- **Hero:** headline line-height 0.8 on phones (template); content now starts 351px down like the template (tag 351, headline 395 vs 394, subline 497 vs 494, rating 676 vs 673). Booking card follows below. Dark tag pills 28px tall.
- **About:** phone grid column 342px (17px sides) like the template → cards 163×174 exactly; titles weight 400; no gap between title and text.
- **The Cabin:** phone top padding 64px, 88px gap before the cards, card subtitle 18px, size/check-in figure 20px (24px desktop), photo inset 16px.
- **Intro, Quotes, Experiences:** already matched (differences are wording-driven line counts only).
- **Quotes heading revised (client: phone view not consistent):** the template uses a 64px heading on phones and tablet; "Stays worth remembering" was too long for that size, so the heading is now **"Stays to remember"** at the template's sizes everywhere (80px desktop, 64px tablet and phone, two lines). Phone heading now sits exactly where the template's does (336px down, 141px tall). Tablet uses two lines so the heading clears both photos (checked at every scroll position).
- Phone: per-quote "Name · Airbnb review" credits would collide with the 64px heading (the template has none), so on phones they are visually hidden (still read by screen readers) and one line at the foot of the section credits all four: "Excerpts from Erini, Anna, Noah and Kimberley's Airbnb reviews". Tablet/desktop keep the per-quote credits.
- **Phone quote motion (client: "static on mobile")** — the template does move its quotes on phones: each drifts upward while the section crosses the middle of the screen (scroll window "start center" → "end center"), by 90 / 170 / 180 / 140px. Added the same drift (with the shared scroll spring). Sampled at 8 scroll points: positions match the template within 1px from start to finish. The quotes stage now rebuilds when the layout size changes so the right scroll window is always used.
- Hero headline (phones): line height 0.8 → 0.92 at client request for a little more space between the two lines (deliberate deviation from the template).

### Phase 7 — Testimonials (2026-11-26) — approved 2026-11-27
- Reference ("Reflections from our guests"): mist section, 88px top / 112px bottom, 74px heading→list. Pill + 48px heading (32px tablet/phone). Three columns (348px, 32px gaps; tablet 229px in a 747px row): five 22×20 stars (#C7CFC4), 16px #666 review, 88px round portrait (61px phone) with soft shadow, 24px name (18px tablet/phone) and 16px sage "from …". Phone: stacked, 92px apart.
- Ours: pill "Airbnb guest reviews" (the Airbnb attribution), heading "In our guests' words". Full, unedited reviews from Erini (Toronto), Noah (Ottawa — longest, middle column like the reference) and Tyler (Kingston). All five-star.
- Portraits: template placeholders (Tyler uses the template's first testimonial portrait, `template-avatar-5.jpg`) — ⚠ replace before launch like the others.
- Measured at 1440 / 900 / 375: positions match the reference within 1px (section height differs because our reviews are shorter).
- Files: `src/components/testimonials/Testimonials.tsx` (new), `src/content/images.ts`, `src/App.tsx`, `public/images/placeholder/template-avatar-5.jpg`.
- Client asked for one more review: added **Anna** (Toronto) — "Absolutely loved staying at Tiffany's. It's beautiful and peaceful." Layout becomes four columns on desktop (254px each, same 32px gaps and card anatomy), 2 × 2 on tablet, stacked on phones (deliberate deviation from the reference's three).

### Phase 8 — FAQ (2026-11-27) — approved 2026-11-27

- `src/components/faq/Faq.tsx` (new), `faqs` added to `src/content/property.ts`, wired into `App.tsx` after Testimonials (section id `faq`).
- Mirrors the reference "Frequently asked questions", measured at 1440 / 900 / 375:
  - Desktop: pill + 48px heading in a 443px left column (96px inset), 447px accordion on the right, 32px gap.
  - Tablet: stacked, 32px heading, accordion max 736px. Phone: stacked, full width.
  - Rows 72px (24px padding, 16px light question in #5d7656 → forest when open), 25px hairline plus that folds into a minus, divider rgba(68,68,68,0.2). Answers 14px black, 16px under the question, height + fade animation. One open at a time.
  - Spacing from the testimonials and 88px bottom padding match the reference within a few px.
- Accessible: real `<button>`s inside `<h3>`, `aria-expanded` / `aria-controls`, answer panels are labelled regions, visible focus ring.
- Content: all 12 Q&As from the brief, reworded only for second person (“you”) — no new policies, fees or cancellation terms. Cold plunge answer says only “seasonal” (months pending, see open questions).
- Deviation: 12 questions instead of the reference's 5, so the right column runs longer than the heading column on desktop.

### Phase 9 — Contact (2026-11-27) — approved 2026-11-27

- `src/components/contact/Contact.tsx` (new), `contact` config added to `src/content/property.ts`, section id `contact` (the Experiences "Exploring Ontario" card and nav Contact link land here). The dev-preview block's `#contact` stand-in was removed.
- Mirrors the reference "Get in touch with us" on its lichen band, measured at 1440 / 900 / 375 (section 690px tall on desktop and tablet; stacked on phone with the button centred).
- Left rows use only confirmed facts: **Your hosts** (Tiffany and Amar), **Response time** (usually within an hour), **Location** (Faraday, Ontario — "exact address is shared after booking"). E-mail / telephone rows are built in but hidden until `contact.email` / `contact.phone` are set — none were supplied.
- Form: name, e-mail, message with the reference's underlined fields (moss on focus). **No form endpoint yet**: submitting shows a "Website preview" notice saying the message has *not* been sent and pointing to Airbnb. Setting `contact.formEndpoint` turns on real sending (POST FormData) with sent / error messages.
- Heading adapted: "Questions before you book? We’re here for you."
- Still open: where the "Meet the hosts" story goes (not added here — the reference section has no slot for it).

### Phase 10 — Footer (2026-11-27) — approved 2026-11-27

- `src/components/layout/Footer.tsx` (new), rendered after `<main>` in `App.tsx`. The temporary "Development preview" block is gone — every section is now real.
- Mirrors the reference footer on forest, measured at 1440 / 900 / 375 (446 / 471px tall on desktop / tablet):
  - Row 1: the five page links (same as the top nav, roll hover) + a slot on the right, 40px padding, 1px moss hairline below.
  - Row 2: large DM Serif wordmark (56px; 41px on phone) + tagline "Slow living, *among the pines.*" with the reference's serif accent.
  - Desktop: links left / slot right, wordmark and tagline side by side. Tablet and phone: everything centred and stacked.
- **Social icons:** the reference shows five (Instagram, LinkedIn, etc.). None were supplied, so the slot holds a single "Find us on Airbnb ↗" link to the real listing instead. Swap in real social links when the hosts have them.
- Tagline is new copy drawn from the brief's slow-living positioning — easy to change in the footer file.

### Phase 11 — Final full review (2026-11-27)

**Checked and passing**
- Build + type check: clean. Browser console: no errors or warnings.
- Links: every in-page link (#home, #about, #cabin, #experiences, #faq, #contact, #book) has a target; the one external link (Airbnb) opens in a new tab with `noopener`.
- Accessibility: one `h1`, logical h2/h3 order, every section named, every image has alt text (decorative portraits use empty alt), every button/link/field has a name, no duplicate ids, skip link, keyboard-operable booking bar and FAQ, visible focus rings.
- Content accuracy: all facts on the page cross-checked against the brief (specs, amenities, check-in/out, ratings, reviews word for word). Hero "+24" + 4 portraits = 28 reviews. No address, prices, fees or cancellation terms anywhere.
- Layout: no sideways scrolling at 320, 375, 414, 768, 800, 820, 900, 1024, 1200, 1440, 1920px.
- Reduced motion: every scroll/entrance animation checks `useReducedMotion`; `MotionConfig reducedMotion="user"` + CSS override cover the rest.
- Performance: first view loads the hero (367 KB at 1440px) + four small portraits; all other photos are lazy-loaded with responsive `srcset`. JS 139 KB gzipped.

**Fixed in this review**
- Contact columns overflowed (page scrolled sideways) on tablets 800–850px wide → columns now flex down to fit; unchanged at the measured 900 / 1440px layouts.
- "Stays to remember" quotes were clipped on 320px phones and 800–820px tablets → each quote is kept inside the stage on narrower screens; unchanged at 375 / 821 / desktop.
- Two-line headings read as "cabinamong" / "toremember" in the page text (search engines, copy-paste) → a real space is now kept before the line break. No visual change.
- SEO: added `og:site_name`, `og:image` (+ alt), `twitter:card` and `VacationRental` structured data (town/province only — no street address).

**Before launch (still open)**
- Domain: make `og:image` / structured-data image URLs absolute and add `<link rel="canonical">`.
- Favicon / logo (currently none).
- Booking engine (`booking.engineUrl`) and contact form endpoint (`contact.formEndpoint`) — both are labelled previews until set.
- Replace the template portraits (hero + quotes + testimonials) with real guest photos (with permission) or initials.
- Hosts to confirm: cold plunge season, e-mail / phone, social accounts, the four flagged photos (barbecue, projector lounge, yoga mats, food board), and where the "Meet the hosts" story should go.
- Copy: the brief's "winter tyres" and "rubbish" are kept as written; Canadian usage is usually "tires" and "garbage" — client to decide.
- Optional: serve photos as WebP/AVIF (e.g. via the host's image CDN) — the 1440px JPEGs are 0.4–0.7 MB each.

### Brand rename (2026-11-27)

- Client renamed the brand from "Between Pines" to **On Cabin Time**: `brand.name` in `src/content/property.ts` (nav wordmark, intro heading, footer wordmark) plus page title, social preview tags and structured data in `index.html`.

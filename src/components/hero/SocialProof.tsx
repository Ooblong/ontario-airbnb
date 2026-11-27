import { placeholderReviewerAvatars } from '../../content/images'
import { reviews, socialProof } from '../../content/property'

/**
 * Mirrors the reference's avatar stack + "+56" bubble. Circles use the
 * TEMPORARY template portraits from `placeholderReviewerAvatars` (replace before
 * launch); any reviewer without one falls back to their initial.
 */
export function SocialProof() {
  const shown = reviews.slice(0, 4)
  const more = socialProof.reviewCount - shown.length
  const tones = ['bg-lichen', 'bg-sage', 'bg-[#a9b7a4]', 'bg-[#dfe5dc]']

  return (
    <div className="flex flex-col gap-4 tablet:flex-row tablet:items-center tablet:gap-6">
      <div className="relative h-[50px] w-[170px] shrink-0" aria-hidden="true">
        {shown.map((r, i) => {
          const avatar = placeholderReviewerAvatars[r.name]
          return avatar ? (
            <img
              key={r.name}
              src={avatar}
              alt=""
              width={50}
              height={50}
              decoding="async"
              data-placeholder="template-avatar"
              className="absolute top-0 h-[50px] w-[50px] rounded-full border-2 border-white object-cover"
              style={{ left: i * 30 }}
            />
          ) : (
            <span
              key={r.name}
              className={`absolute top-0 grid h-[50px] w-[50px] place-items-center rounded-full border-2 border-forest text-[16px] leading-none font-normal text-forest ${tones[i]}`}
              style={{ left: i * 30 }}
            >
              {r.name[0]}
            </span>
          )
        })}
        <span
          className="absolute top-0 grid h-[50px] w-[50px] place-items-center rounded-full border-2 border-forest bg-white text-[14px] leading-none font-normal tracking-[-0.02em] text-ink"
          style={{ left: shown.length * 30 }}
        >
          +{more}
        </span>
      </div>
      <p className="max-w-[240px] text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-white">
        Rated <strong className="font-bold">{socialProof.rating.toFixed(1)} by {socialProof.reviewCount} guests</strong>
        {socialProof.guestFavourite && <> — an {socialProof.source} Guest Favourite.</>}
      </p>
    </div>
  )
}

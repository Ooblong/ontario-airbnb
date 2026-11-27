import { ArrowUpRight } from 'lucide-react'
import { navLinks } from '../../content/navigation'
import { brand, property, socialProof } from '../../content/property'

/**
 * Footer — mirrors the reference footer on forest:
 * row 1 (40px padding, moss hairline below): page links left, social slot right;
 * row 2 (112px below on desktop): large DM Serif wordmark + one-line tagline with a serif accent.
 * Desktop 62 / 112px top / bottom padding; tablet and phone centre everything with 64px rhythm.
 * No social accounts were supplied, so the social slot links to the Airbnb listing instead.
 */
export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto flex w-[min(var(--container-content),calc(100%-48px))] flex-col gap-16 py-16 tablet:w-[min(var(--container-content),calc(100%-64px))] desktop:gap-28 desktop:pt-[62px] desktop:pb-28">
        <div className="flex flex-col items-center gap-12 border-b border-moss py-10 desktop:flex-row desktop:justify-between desktop:gap-6">
          <nav aria-label="Footer">
            <ul className="flex flex-col items-center gap-5 tablet:flex-row tablet:gap-6 tablet:flex-wrap tablet:justify-center">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="roll text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-white">
                    <span>{l.label}</span>
                    <span aria-hidden="true">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={property.airbnbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-white"
          >
            <span className="underline-offset-4 group-hover:underline">Find us on {socialProof.source}</span>
            <ArrowUpRight
              aria-hidden="true"
              size={18}
              strokeWidth={1.25}
              className="transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <div className="flex flex-col items-center gap-8 text-center desktop:flex-row desktop:gap-[72px] desktop:text-left">
          <p className="font-display text-[41px] leading-none tracking-[-0.02em] whitespace-nowrap text-mist tablet:text-[56px]">
            {brand.name}
          </p>
          <p className="text-[18px] leading-[1.1] font-light tracking-[-0.02em] text-white">
            Slow living, <span className="font-display italic">among the pines.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

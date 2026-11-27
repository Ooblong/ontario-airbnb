import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks } from '../../content/navigation'
import { brand } from '../../content/property'
import { openBooking } from '../../lib/events'
import { BrandMark } from '../ui/BrandMark'
import { BookStayButton } from '../ui/BookStayButton'

const SCROLL_THRESHOLD = 40

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: Escape closes, focus moves into the panel, page scroll locked.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [menuOpen])

  // Close the mobile menu if the viewport grows into the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 50rem)')
    const onChange = () => mq.matches && setMenuOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const handleBook = () => {
    setMenuOpen(false)
    openBooking()
  }

  const pill = scrolled && !menuOpen
  /** Phone bar ink: reference turns the bar solid mist with forest logo + icon once scrolled. */
  const phoneInk = pill ? 'forest' : 'mist'

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ——— Tablet / desktop ——— */}
      <nav aria-label="Main" className="hidden p-5 tablet:block">
        <div
          className={`mx-auto flex items-center justify-between transition-[max-width,padding,background-color,border-radius,transform,color] duration-500 ease-(--ease-soft) ${
            pill
              ? 'max-w-[889px] -translate-y-3 rounded-[50px] bg-mist/60 py-3 pr-3 pl-[26px] text-forest backdrop-blur-[5px]'
              : 'max-w-(--container-content) translate-y-1 rounded-none bg-transparent px-0 py-0 text-mist'
          }`}
        >
          <a href="#home" aria-label={`${brand.name} — home`} className="shrink-0">
            <BrandMark className="block text-[32px]" />
          </a>
          <div className="flex items-center">
            <ul className="flex items-center gap-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`roll text-[14px] font-light tracking-[-0.02em] ${pill ? 'text-forest' : 'text-white'}`}
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <BookStayButton
              onClick={handleBook}
              className={`transition-[margin] duration-500 ease-(--ease-soft) ${pill ? 'ml-5' : 'ml-[70px]'}`}
            />
          </div>
        </div>
      </nav>

      {/* ——— Phone ——— */}
      <nav aria-label="Main" className="tablet:hidden">
        <div
          className={`relative z-10 flex h-16 items-center justify-between pr-2.5 pl-5 transition-colors duration-[400ms] ease-out ${
            pill ? 'bg-mist' : 'bg-transparent'
          }`}
        >
          <a href="#home" aria-label={`${brand.name} — home`} onClick={() => setMenuOpen(false)}>
            <BrandMark className={`block text-[32px] transition-colors duration-[400ms] ease-out ${phoneInk === 'forest' ? 'text-forest' : 'text-mist'}`} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
            className="relative h-11 w-11 rounded-full"
          >
            <span
              className={`absolute left-3 h-0.5 w-5 rounded-[10px] transition-[transform,top,background-color] duration-300 ${
                menuOpen ? 'top-[21px] rotate-45' : 'top-4'
              } ${menuOpen ? 'bg-[#999]' : phoneInk === 'forest' ? 'bg-forest' : 'bg-mist'}`}
            />
            <span
              className={`absolute left-3 h-0.5 w-5 rounded-[10px] transition-[transform,top,background-color] duration-300 ${
                menuOpen ? 'top-[21px] -rotate-45' : 'top-[27px]'
              } ${menuOpen ? 'bg-[#999]' : phoneInk === 'forest' ? 'bg-forest' : 'bg-mist'}`}
            />
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              ref={panelRef}
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              exit={{ clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-0 bg-moss pt-16"
            >
              <ul className="flex flex-col items-center gap-5 pt-[100px] pb-[100px]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block text-[14px] leading-[1.4] font-light tracking-[-0.02em] text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex justify-center pb-[88px]">
                <BookStayButton onClick={handleBook} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

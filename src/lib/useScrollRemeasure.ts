import { useEffect } from 'react'

/**
 * Framer Motion measures scroll-linked sections on window resize only. When the
 * page height changes for other reasons (pinned sections measuring themselves,
 * fonts or images loading), positions go stale and scroll animations drift out
 * of sync. This watches the document height and asks Framer Motion to re-measure.
 */
export function useScrollRemeasure() {
  useEffect(() => {
    let frame = 0
    let lastHeight = document.documentElement.scrollHeight
    const ro = new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight
      if (h === lastHeight) return
      lastHeight = h
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))
    })
    ro.observe(document.body)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])
}

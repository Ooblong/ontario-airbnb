/**
 * Scroll-smoothing spring matched to the Framer template's scroll-linked effects:
 * critically damped (no overshoot), ≈50% of a jump in ~180ms, settled by ~450–600ms.
 */
export const SCROLL_SPRING = { stiffness: 140, damping: 23.7, mass: 1, restDelta: 0.5 }

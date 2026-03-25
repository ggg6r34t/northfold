import type { Variants, Transition } from "framer-motion"

// Refined timing - slower, more considered
export const timing = {
  fast: 0.4,
  normal: 0.6,
  slow: 0.8,
  stagger: 0.06,
} as const

// Premium easing - smoother, more refined curves
export const ease = {
  out: [0.215, 0.61, 0.355, 1], // Smooth deceleration
  inOut: [0.645, 0.045, 0.355, 1], // Refined in-out
} as const

// Base transition
export const baseTransition: Transition = {
  duration: timing.normal,
  ease: ease.out,
}

// Primary reveal - very subtle upward movement
export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
}

// Pure fade - no movement
export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: timing.normal,
      ease: ease.out,
    },
  },
}

// Stagger container - refined timing
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: timing.stagger,
      delayChildren: 0.05,
    },
  },
}

// Viewport settings
export const viewportOnce = {
  once: true,
  margin: "-60px",
  amount: 0.15 as const,
}

import type { Variants } from 'framer-motion';

/**
 * PROJECT ORION — MOTION ENGINE CONFIGURATIONS & VARIANTS
 * Strict alignment with Part 1 Design Bible timing and physics tokens.
 * Hardware-accelerated transforms (opacity and transform only).
 */

export const MOTION_TOKENS = {
  duration: {
    instant: 0.08,  // 80ms - Button presses
    micro: 0.15,    // 150ms - Tooltips
    standard: 0.25, // 250ms - Dropdowns, popups
    expressive: 0.45,// 450ms - Modal reveals, route shifts
    deliberate: 0.70 // 700ms - Hero reveals
  },
  easing: {
    easeOutExpo: [0.16, 1, 0.3, 1],
    easeOutQuart: [0.25, 1, 0.5, 1],
    springSnappy: { stiffness: 400, damping: 30, mass: 0.8 },
    springGentle: { stiffness: 180, damping: 24, mass: 1.0 }
  }
} as const;

export const FADE_UP_VARIANT: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_TOKENS.duration.expressive,
      ease: MOTION_TOKENS.easing.easeOutExpo,
    },
  },
};

export const FADE_IN_VARIANT: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: MOTION_TOKENS.duration.standard,
      ease: MOTION_TOKENS.easing.easeOutQuart,
    },
  },
};

export const STAGGER_CONTAINER_VARIANT: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const MODAL_REVEAL_VARIANT: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: MOTION_TOKENS.duration.standard,
      ease: MOTION_TOKENS.easing.easeOutExpo,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: {
      duration: MOTION_TOKENS.duration.micro,
    },
  },
};

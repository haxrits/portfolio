/**
 * PROJECT ORION — DESIGN TOKENS CONSTANTS
 * TypeScript representations of global CSS variables for dynamic JS manipulation.
 */

export const DESIGN_TOKENS = {
  radius: {
    sm: '8px',
    md: '16px',
    lg: '24px',
    max: '32px',
  },
  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    6: '24px',
    8: '32px',
    12: '48px',
    16: '64px',
    24: '96px',
    32: '128px',
  },
  opacity: {
    100: 1.0,
    80: 0.8,
    60: 0.6,
    40: 0.4,
    20: 0.2,
  },
  blur: {
    max: '10px',
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },
} as const;

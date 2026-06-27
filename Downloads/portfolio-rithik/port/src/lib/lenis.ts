/**
 * PROJECT ORION — LENIS SMOOTH SCROLL CONFIGURATION
 * Inertia dampening configuration for tactile precision.
 */

export const LENIS_CONFIG = {
  duration: 1.2,
  easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical' as const,
  gestureOrientation: 'vertical' as const,
  smoothWheel: true,
  wheelMultiplier: 1.0,
  touchMultiplier: 2.0,
};

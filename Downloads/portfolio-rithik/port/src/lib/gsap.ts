import gsap from 'gsap';

/**
 * PROJECT ORION — GSAP REGISTRATION INFRASTRUCTURE
 * Pre-configures GSAP defaults for scroll-triggered micro-animations.
 */

if (typeof window !== 'undefined') {
  gsap.config({
    nullTargetWarn: false,
    autoSleep: 60,
  });
}

export { gsap };

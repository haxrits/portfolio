import { useCallback } from 'react';

/**
 * Custom hook providing programmatic smooth scroll controls via Lenis or native fallbacks.
 */
export function useLenisScroll() {
  const scrollTo = useCallback((target: string | HTMLElement, offset = -80) => {
    if (typeof window === 'undefined') return;

    // Check if global Lenis instance exists on window
    const lenis = (window as unknown as { lenis?: { scrollTo: (target: unknown, options?: unknown) => void } }).lenis;

    if (lenis) {
      lenis.scrollTo(target, { offset });
    } else {
      let element: HTMLElement | null = null;
      if (typeof target === 'string') {
        const id = target.startsWith('#') ? target.slice(1) : target;
        element = document.getElementById(id);
      } else if (target instanceof HTMLElement) {
        element = target;
      }

      if (element) {
        const y = element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  }, []);

  return { scrollTo };
}

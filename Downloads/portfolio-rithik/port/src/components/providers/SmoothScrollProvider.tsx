'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { LENIS_CONFIG } from '@/lib/lenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function SmoothScrollProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const lenis = new Lenis(LENIS_CONFIG);
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    function raf(time: number): void {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      delete (window as unknown as { lenis?: Lenis }).lenis;
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  return <>{children}</>;
}

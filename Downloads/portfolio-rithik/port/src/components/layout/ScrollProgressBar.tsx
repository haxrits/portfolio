'use client';

import React from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ScrollProgressBar(): React.JSX.Element | null {
  const progress = useScrollProgress();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <div
      className="fixed top-0 inset-x-0 h-[2px] bg-[var(--text-primary)] z-[var(--z-cursor)] origin-left pointer-events-none transition-transform duration-75 ease-out"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}

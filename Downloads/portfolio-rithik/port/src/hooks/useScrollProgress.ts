import { useState, useEffect } from 'react';

/**
 * Returns active vertical scroll progress percentage from 0.0 to 1.0.
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const calculateProgress = (): void => {
      const currentScroll = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (scrollHeight > 0) {
        setProgress(Number((currentScroll / scrollHeight).toFixed(4)));
      }
    };

    window.addEventListener('scroll', calculateProgress, { passive: true });
    calculateProgress();

    return () => {
      window.removeEventListener('scroll', calculateProgress);
    };
  }, []);

  return progress;
}

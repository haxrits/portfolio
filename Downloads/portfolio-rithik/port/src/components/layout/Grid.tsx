import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface GridProps extends BaseComponentProps, React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 12;
  gap?: 'sm' | 'md' | 'lg';
}

export function Grid({
  children,
  className,
  cols = 12,
  gap = 'md',
  ...props
}: GridProps): React.JSX.Element {
  const colStyles = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    12: 'grid-cols-12',
  };

  const gapStyles = {
    sm: 'gap-[var(--space-4)]',
    md: 'gap-[var(--space-6)] lg:gap-[var(--space-8)]',
    lg: 'gap-[var(--space-8)] lg:gap-[var(--space-12)]',
  };

  return (
    <div className={cn('grid', colStyles[cols], gapStyles[gap], className)} {...props}>
      {children}
    </div>
  );
}

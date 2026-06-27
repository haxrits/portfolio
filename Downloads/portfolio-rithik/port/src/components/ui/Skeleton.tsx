import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export function Skeleton({
  className,
  ...props
}: BaseComponentProps & React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div
      className={cn(
        'animate-pulse rounded-[var(--radius-sm)] bg-[var(--bg-surface-l3)] border border-[var(--border-subtle)]',
        className
      )}
      {...props}
    />
  );
}

import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface SpinnerProps extends BaseComponentProps, React.HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
}

export function Spinner({
  className,
  size = 'md',
  ...props
}: SpinnerProps): React.JSX.Element {
  const sizeStyles = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-3',
  };

  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block animate-spin rounded-full border-solid border-[var(--text-primary)] border-t-transparent',
        sizeStyles[size],
        className
      )}
      {...props}
    >
      <span className="sr-only">Loading...</span>
    </span>
  );
}

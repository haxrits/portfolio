import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface DividerProps extends BaseComponentProps, React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'subtle' | 'default' | 'strong';
}

export function Divider({
  className,
  orientation = 'horizontal',
  variant = 'default',
  ...props
}: DividerProps): React.JSX.Element {
  const borderVariants = {
    subtle: 'border-[var(--border-subtle)]',
    default: 'border-[var(--border-default)]',
    strong: 'border-[var(--border-strong)]',
  };

  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn('h-full w-[1px] border-r', borderVariants[variant], className)}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn('w-full h-[1px] border-b my-[var(--space-4)]', borderVariants[variant], className)}
      {...props}
    />
  );
}

import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface BadgeProps extends BaseComponentProps, React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'dot';
}

export function Badge({
  children,
  className,
  variant = 'default',
  ...props
}: BadgeProps): React.JSX.Element {
  const variantStyles = {
    default:
      'bg-[var(--bg-surface-l3)] text-[var(--text-primary)] border border-[var(--border-default)]',
    outline:
      'bg-transparent text-[var(--text-secondary)] border border-[var(--border-subtle)]',
    dot: 'bg-[var(--bg-surface-l2)] text-[var(--text-primary)] border border-[var(--border-default)] pl-2.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[var(--radius-sm)] text-[var(--font-size-code)] font-mono tracking-tight transition-colors',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {variant === 'dot' && (
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)] animate-pulse" />
      )}
      {children}
    </span>
  );
}

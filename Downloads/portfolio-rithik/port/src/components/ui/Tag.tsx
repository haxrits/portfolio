import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface TagProps extends BaseComponentProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  isClickable?: boolean;
}

export function Tag({
  children,
  className,
  isActive = false,
  isClickable = true,
  ...props
}: TagProps): React.JSX.Element {
  return (
    <button
      type="button"
      disabled={!isClickable}
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-[var(--radius-sm)] text-[var(--font-size-small)] font-mono transition-all duration-200 border text-xs',
        isActive
          ? 'bg-[var(--text-primary)] text-[var(--bg-base)] border-[var(--text-primary)] font-semibold shadow-[var(--shadow-subtle)]'
          : 'bg-[var(--bg-surface-l1)] text-[var(--text-secondary)] border-[var(--border-default)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-l2)]',
        !isClickable && 'pointer-events-none opacity-80',
        isClickable && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

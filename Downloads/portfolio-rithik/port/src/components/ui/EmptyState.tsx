import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface EmptyStateProps extends BaseComponentProps, React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  title = 'NO_DATA_FOUND',
  description = 'There are no items matching your request context.',
  action,
  className,
  ...props
}: EmptyStateProps): React.JSX.Element {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-[var(--space-12)] px-[var(--space-6)] rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-l1)]',
        className
      )}
      {...props}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] mb-2">
        SYSTEM_STATE // EMPTY
      </span>
      <h4 className="text-[var(--font-size-h3)] font-[var(--font-weight-h3)] text-[var(--text-primary)] mb-1">
        {title}
      </h4>
      <p className="text-[var(--font-size-small)] text-[var(--text-secondary)] max-w-sm mb-4">
        {description}
      </p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

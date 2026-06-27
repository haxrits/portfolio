import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';
import { Button } from './Button';

export interface ErrorStateProps extends BaseComponentProps, React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'UNEXPECTED_SYSTEM_ERROR',
  description = 'An operational error occurred while rendering this module state.',
  onRetry,
  className,
  ...props
}: ErrorStateProps): React.JSX.Element {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-[var(--space-12)] px-[var(--space-6)] rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface-l2)]',
        className
      )}
      {...props}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] mb-2">
        SYSTEM_EXCEPTION // DEGRADED
      </span>
      <h4 className="text-[var(--font-size-h3)] font-[var(--font-weight-h3)] text-[var(--text-primary)] mb-1">
        {title}
      </h4>
      <p className="text-[var(--font-size-small)] text-[var(--text-secondary)] max-w-sm mb-4">
        {description}
      </p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          RERETRY_EXECUTION
        </Button>
      )}
    </div>
  );
}

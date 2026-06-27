import React from 'react';
import { cn } from '@/lib/utils';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  isError?: boolean;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, isError = false, rows = 4, ...props }, ref) => {
    return (
      <textarea
        rows={rows}
        className={cn(
          'flex min-h-[80px] w-full rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface-l1)] px-3 py-2 text-sm font-sans text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus-visible:outline-none focus-visible:border-[var(--border-focus)] focus-visible:ring-1 focus-visible:ring-[var(--border-focus)] disabled:cursor-not-allowed disabled:opacity-50 resize-y',
          isError && 'border-red-500 focus-visible:ring-red-500',
          className
        )}
        ref={ref}
        aria-invalid={isError ? 'true' : undefined}
        {...props}
      />
    );
  }
);

TextArea.displayName = 'TextArea';

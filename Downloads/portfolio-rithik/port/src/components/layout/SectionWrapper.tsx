import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface SectionWrapperProps extends BaseComponentProps, React.HTMLAttributes<HTMLElement> {
  id: string;
  title?: string;
  subtitle?: string;
  categoryTag?: string;
}

export function SectionWrapper({
  children,
  className,
  id,
  title,
  subtitle,
  categoryTag,
  ...props
}: SectionWrapperProps): React.JSX.Element {
  return (
    <section
      id={id}
      className={cn(
        'py-[var(--space-16)] md:py-[var(--space-24)] border-b border-[var(--border-subtle)] relative',
        className
      )}
      {...props}
    >
      {(title || categoryTag) && (
        <div className="mb-[var(--space-12)]">
          {categoryTag && (
            <span className="font-mono text-[var(--font-size-code)] uppercase tracking-widest text-[var(--text-tertiary)] block mb-[var(--space-2)]">
              {categoryTag}
            </span>
          )}
          {title && (
            <h2 className="text-[var(--font-size-h1)] font-[var(--font-weight-h1)] leading-[var(--line-height-h1)] tracking-[var(--letter-spacing-h1)] text-[var(--text-primary)] font-sans">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-[var(--font-size-body-lead)] text-[var(--text-secondary)] mt-[var(--space-3)] max-w-2xl font-sans">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

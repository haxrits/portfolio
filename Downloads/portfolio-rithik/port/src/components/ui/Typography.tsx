import React from 'react';
import type { BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';

export interface TypographyProps extends BaseComponentProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'code';
}

export function Display({ children, className, as: Component = 'h1' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-display)] leading-[var(--line-height-display)] tracking-[var(--letter-spacing-display)] font-[var(--font-weight-display)] text-[var(--text-primary)] font-sans',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function Heading1({ children, className, as: Component = 'h1' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-h1)] leading-[var(--line-height-h1)] tracking-[var(--letter-spacing-h1)] font-[var(--font-weight-h1)] text-[var(--text-primary)] font-sans',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function Heading2({ children, className, as: Component = 'h2' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-h2)] leading-[var(--line-height-h2)] tracking-[var(--letter-spacing-h2)] font-[var(--font-weight-h2)] text-[var(--text-primary)] font-sans',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function Heading3({ children, className, as: Component = 'h3' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-h3)] leading-[var(--line-height-h3)] tracking-[var(--letter-spacing-h3)] font-[var(--font-weight-h3)] text-[var(--text-primary)] font-sans',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function Lead({ children, className, as: Component = 'p' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] tracking-[var(--letter-spacing-body-lead)] font-[var(--font-weight-body-lead)] text-[var(--text-secondary)] font-sans',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function Paragraph({ children, className, as: Component = 'p' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-body)] leading-[var(--line-height-body)] tracking-[var(--letter-spacing-body)] font-[var(--font-weight-body)] text-[var(--text-secondary)] font-sans',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function Small({ children, className, as: Component = 'span' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-small)] leading-[var(--line-height-small)] tracking-[var(--letter-spacing-small)] font-[var(--font-weight-small)] text-[var(--text-tertiary)] font-sans',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function CodeText({ children, className, as: Component = 'code' }: TypographyProps): React.JSX.Element {
  return (
    <Component
      className={cn(
        'text-[var(--font-size-code)] leading-[var(--line-height-code)] tracking-[var(--letter-spacing-code)] font-[var(--font-weight-code)] text-[var(--text-primary)] font-mono',
        className
      )}
    >
      {children}
    </Component>
  );
}

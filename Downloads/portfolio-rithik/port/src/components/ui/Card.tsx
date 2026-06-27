import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface CardProps extends BaseComponentProps, React.HTMLAttributes<HTMLDivElement> {
  elevation?: 'l1' | 'l2' | 'l3';
  isHoverable?: boolean;
}

export function Card({
  children,
  className,
  elevation = 'l1',
  isHoverable = false,
  ...props
}: CardProps): React.JSX.Element {
  const elevationStyles = {
    l1: 'bg-[var(--bg-surface-l1)] border-[var(--border-default)]',
    l2: 'bg-[var(--bg-surface-l2)] border-[var(--border-default)]',
    l3: 'bg-[var(--bg-surface-l3)] border-[var(--border-strong)]',
  };

  return (
    <div
      className={cn(
        'border rounded-[var(--radius-md)] transition-all duration-200 p-[var(--space-6)]',
        elevationStyles[elevation],
        isHoverable &&
          'hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-l2)] hover:shadow-[var(--shadow-card)] cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }: BaseComponentProps & React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div className={cn('flex flex-col space-y-1.5 mb-[var(--space-4)]', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }: BaseComponentProps & React.HTMLAttributes<HTMLHeadingElement>): React.JSX.Element {
  return (
    <h3
      className={cn(
        'text-[var(--font-size-h3)] font-[var(--font-weight-h3)] leading-[var(--line-height-h3)] tracking-[var(--letter-spacing-h3)] text-[var(--text-primary)] font-sans',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className, ...props }: BaseComponentProps & React.HTMLAttributes<HTMLParagraphElement>): React.JSX.Element {
  return (
    <p
      className={cn(
        'text-[var(--font-size-small)] leading-[var(--line-height-small)] text-[var(--text-secondary)] font-sans',
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({ children, className, ...props }: BaseComponentProps & React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div className={cn('space-y-[var(--space-4)]', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className, ...props }: BaseComponentProps & React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div className={cn('flex items-center pt-[var(--space-4)] mt-[var(--space-4)] border-t border-[var(--border-subtle)]', className)} {...props}>
      {children}
    </div>
  );
}

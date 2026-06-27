import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface ContainerProps extends BaseComponentProps, React.HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'small' | 'large';
}

export function Container({
  children,
  className,
  size = 'default',
  ...props
}: ContainerProps): React.JSX.Element {
  const sizeStyles = {
    small: 'max-w-4xl',
    default: 'max-w-[var(--container-max)]',
    large: 'max-w-7xl',
  };

  return (
    <div
      className={cn('w-full mx-auto px-4 sm:px-6 lg:px-8', sizeStyles[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}

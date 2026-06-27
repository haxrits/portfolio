import React from 'react';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface IconWrapperProps extends BaseComponentProps, React.HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function IconWrapper({
  children,
  className,
  size = 'md',
  ...props
}: IconWrapperProps): React.JSX.Element {
  const sizeStyles = {
    sm: 'w-4 h-4 text-xs',
    md: 'w-5 h-5 text-sm',
    lg: 'w-6 h-6 text-base',
    xl: 'w-8 h-8 text-lg',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center shrink-0 text-[var(--text-primary)] [&>svg]:w-full [&>svg]:h-full [&>svg]:stroke-[1.5px]',
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

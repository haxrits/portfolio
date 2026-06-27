import React from 'react';
import NextLink from 'next/link';
import { cn } from '@/lib/utils';
import type { BaseComponentProps } from '@/types';

export interface LinkProps
  extends BaseComponentProps,
    React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  isExternal?: boolean;
  isMagnetic?: boolean;
}

export function Link({
  children,
  className,
  href,
  isExternal = false,
  isMagnetic = false,
  ...props
}: LinkProps): React.JSX.Element {
  const isExternalLink = isExternal || href.startsWith('http://') || href.startsWith('https://');

  const combinedClassName = cn(
    'inline-flex items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 underline-offset-4 hover:underline cursor-pointer font-medium',
    className
  );

  if (isExternalLink) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClassName}
        data-magnetic={isMagnetic ? 'true' : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink
      href={href}
      className={combinedClassName}
      data-magnetic={isMagnetic ? 'true' : undefined}
      {...props}
    >
      {children}
    </NextLink>
  );
}

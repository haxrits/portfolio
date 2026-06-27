'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface ProjectImagePreviewProps {
  src: string;
  alt: string;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'wide';
  className?: string;
  isHovered?: boolean;
}

export function ProjectImagePreview({
  src,
  alt,
  aspectRatio = 'video',
  className,
  isHovered = false,
}: ProjectImagePreviewProps): React.JSX.Element {
  const ratioStyles = {
    video: 'aspect-[16/9]',
    wide: 'aspect-[21/9]',
    square: 'aspect-[1/1]',
    portrait: 'aspect-[4/5]',
  };

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-l2)] transition-all duration-300 shadow-[var(--shadow-card)]',
        ratioStyles[aspectRatio],
        className
      )}
    >
      {/* Dynamic Image Canvas */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={cn(
          'object-cover transition-transform duration-500 ease-out grayscale hover:grayscale-0',
          isHovered && 'scale-105 grayscale-0'
        )}
      />

      {/* Subtle Editorial Vignette Mask Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

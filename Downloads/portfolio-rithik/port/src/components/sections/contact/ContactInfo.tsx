'use client';

import React from 'react';
import { SITE_CONFIG } from '@/config/site.config';
import { Badge } from '@/components/ui/Badge';
import { Link } from '@/components/ui/Link';
import { Flex } from '@/components/layout/Flex';
import { Heading3, Paragraph, Small } from '@/components/ui/Typography';

/**
 * ContactInfo — Displays primary contact channels, availability status,
 * location, and social links. Serves as the direct-action conversion panel.
 */
export function ContactInfo(): React.JSX.Element {
  const { author } = SITE_CONFIG;

  return (
    <div className="space-y-[var(--space-8)]">
      {/* Availability Indicator */}
      <div className="space-y-[var(--space-3)]">
        <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
          CURRENT_STATUS
        </Small>
        <Badge variant="dot">{author.availability}</Badge>
      </div>

      {/* Primary Email */}
      <div className="space-y-[var(--space-2)]">
        <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
          PRIMARY_EMAIL
        </Small>
        <Link
          href={`mailto:${author.email}`}
          className="text-base font-sans font-medium text-[var(--text-primary)] no-underline hover:underline"
        >
          {author.email}
        </Link>
      </div>

      {/* Location & Timezone */}
      <div className="space-y-[var(--space-2)]">
        <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
          LOCATION
        </Small>
        <Paragraph className="text-sm text-[var(--text-secondary)]">
          {author.location}
        </Paragraph>
        <Small className="font-mono text-[11px] text-[var(--text-tertiary)]">
          {author.timezone}
        </Small>
      </div>

      {/* Social Links */}
      <div className="space-y-[var(--space-3)]">
        <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
          CONNECT
        </Small>
        <Flex gap="md" wrap className="items-start">
          <Link
            href={author.social.github}
            isExternal
            className="text-sm font-mono no-underline hover:underline"
          >
            GitHub ↗
          </Link>
          <Link
            href={author.social.linkedin}
            isExternal
            className="text-sm font-mono no-underline hover:underline"
          >
            LinkedIn ↗
          </Link>
          <Link
            href={author.social.twitter}
            isExternal
            className="text-sm font-mono no-underline hover:underline"
          >
            Twitter / X ↗
          </Link>
        </Flex>
      </div>

      {/* Resume Download CTA */}
      <div className="space-y-[var(--space-3)] pt-[var(--space-4)] border-t border-[var(--border-subtle)]">
        <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
          RESUME
        </Small>
        <Heading3 className="text-sm">
          <Link
            href="/resume.pdf"
            className="font-mono text-sm no-underline hover:underline inline-flex items-center gap-2"
          >
            <span>DOWNLOAD_RESUME.PDF</span>
            <span aria-hidden="true">↓</span>
          </Link>
        </Heading3>
      </div>
    </div>
  );
}

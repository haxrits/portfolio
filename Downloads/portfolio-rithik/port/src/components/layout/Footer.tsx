'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site.config';
import { NAV_SECTIONS } from '@/config/constants';
import { Container } from './Container';
import { Flex } from './Flex';
import { Divider } from '@/components/ui/Divider';
import { Link } from '@/components/ui/Link';
import { Small, Paragraph } from '@/components/ui/Typography';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { FADE_IN_VARIANT } from '@/lib/motion';

/**
 * Footer — Final page of the digital product.
 * Creates a sense of intentional completion with copyright, navigation shortcuts,
 * social links, back-to-top interaction, and a closing statement.
 */
export function Footer(): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const { author } = SITE_CONFIG;
  const currentYear = new Date().getFullYear();

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-tertiary)] mt-0"
      role="contentinfo"
    >
      <Container>
        <motion.div
          variants={shouldReduceMotion ? undefined : FADE_IN_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-50px' }}
          className="py-[var(--space-12)] md:py-[var(--space-16)] space-y-[var(--space-8)]"
        >
          {/* Row 1: Navigation Shortcuts + Social Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--space-8)]">
            {/* Navigation Shortcuts */}
            <div className="space-y-[var(--space-3)]">
              <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
                SITEMAP
              </Small>
              <nav aria-label="Footer navigation">
                <ul className="space-y-1.5 list-none pl-0 m-0">
                  {NAV_SECTIONS.map((section) => (
                    <li key={section.id}>
                      <a
                        href={section.href}
                        className="text-xs font-mono text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors duration-150 inline-block"
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Social Links */}
            <div className="space-y-[var(--space-3)]">
              <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
                SOCIAL
              </Small>
              <ul className="space-y-1.5 list-none pl-0 m-0">
                <li>
                  <Link
                    href={author.social.github}
                    isExternal
                    className="text-xs font-mono no-underline hover:underline text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                  >
                    GitHub ↗
                  </Link>
                </li>
                <li>
                  <Link
                    href={author.social.linkedin}
                    isExternal
                    className="text-xs font-mono no-underline hover:underline text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                  >
                    LinkedIn ↗
                  </Link>
                </li>
                <li>
                  <Link
                    href={author.social.twitter}
                    isExternal
                    className="text-xs font-mono no-underline hover:underline text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                  >
                    Twitter / X ↗
                  </Link>
                </li>
              </ul>
            </div>

            {/* Back to Top */}
            <div className="space-y-[var(--space-3)] md:text-right">
              <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
                NAVIGATION
              </Small>
              <button
                onClick={scrollToTop}
                className="text-xs font-mono text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-none p-0"
                aria-label="Scroll back to top of page"
              >
                <span>BACK_TO_TOP</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </div>

          <Divider variant="subtle" />

          {/* Row 2: Closing Statement */}
          <div className="text-center space-y-[var(--space-3)]">
            <Paragraph className="text-xs text-[var(--text-tertiary)] font-sans max-w-md mx-auto leading-relaxed">
              Designed & engineered with intention. Every component, every interaction, every pixel — built to communicate craft.
            </Paragraph>
          </div>

          <Divider variant="subtle" />

          {/* Row 3: Copyright & Build Hash */}
          <Flex justify="between" align="center" wrap className="gap-4">
            <Flex align="center" gap="sm">
              <Small className="font-mono text-[11px] text-[var(--text-tertiary)]">
                © {currentYear} {author.name}
              </Small>
              <span className="text-[var(--border-strong)]" aria-hidden="true">•</span>
              <Small className="font-mono text-[11px] text-[var(--text-tertiary)]">
                All rights reserved.
              </Small>
            </Flex>
            <Small className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[var(--bg-surface-l2)] border border-[var(--border-subtle)] text-[var(--text-tertiary)]">
              build: a4f8c1e
            </Small>
          </Flex>
        </motion.div>
      </Container>
    </footer>
  );
}

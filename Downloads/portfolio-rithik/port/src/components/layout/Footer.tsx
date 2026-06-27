'use client';

import React from 'react';
import { SITE_CONFIG } from '@/config/site.config';

export function Footer(): React.JSX.Element {
  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-tertiary)] font-mono text-xs py-12 mt-24">
      <div className="max-w-[var(--container-max)] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright & Candidate Identity */}
        <div className="flex items-center gap-3">
          <span>© {new Date().getFullYear()} {SITE_CONFIG.author.name}</span>
          <span className="text-[var(--border-strong)]">•</span>
          <span className="px-2 py-0.5 rounded bg-[var(--bg-surface-l2)] border border-[var(--border-subtle)] text-[11px]">
            build: a4f8c1e
          </span>
        </div>

        {/* Back to Top Execution */}
        <button
          onClick={scrollToTop}
          className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1 cursor-pointer"
          aria-label="Scroll back to top of page"
          data-magnetic="true"
        >
          <span>BACK_TO_TOP</span>
          <span>↑</span>
        </button>
      </div>
    </footer>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site.config';
import { NAV_SECTIONS } from '@/config/constants';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useUIStore } from '@/lib/store';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useLenisScroll } from '@/hooks/useLenisScroll';
import { cn } from '@/lib/utils';

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

export function Navbar(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const { setCmdKOpen } = useUIStore();
  const activeSection = useActiveSection(SECTION_IDS);
  const { scrollTo } = useLenisScroll();

  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string): void => {
    e.preventDefault();
    const id = href.replace('#', '');
    scrollTo(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-[var(--z-header)] max-w-5xl mx-auto px-4 pointer-events-none">
      <nav
        className={cn(
          'w-full flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 pointer-events-auto border',
          isScrolled
            ? 'bg-[var(--bg-base)]/80 backdrop-blur-[var(--backdrop-blur-max)] border-[var(--border-default)] shadow-[var(--shadow-card)]'
            : 'bg-[var(--bg-surface-l1)]/60 backdrop-blur-sm border-[var(--border-subtle)]'
        )}
        aria-label="Global Navigation Control Bar"
      >
        {/* Brand Mark & Availability Status */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            className="font-mono text-sm font-bold tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-opacity"
            data-magnetic="true"
          >
            ORION
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono bg-[var(--bg-surface-l2)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)] animate-pulse" />
            {SITE_CONFIG.author.availability}
          </span>
        </div>

        {/* Center Anchors List with Active Pill (Desktop) */}
        <ul className="hidden md:flex items-center gap-2 text-sm font-medium relative">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'px-3 py-1.5 rounded-full transition-colors duration-150 relative z-10 block text-xs font-mono uppercase tracking-wider',
                    isActive
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                  data-magnetic="true"
                >
                  {item.label}
                </a>
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-[var(--bg-surface-l3)] rounded-full -z-0 border border-[var(--border-default)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right Actions & Cmd+K Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCmdKOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-[var(--bg-surface-l2)] text-[var(--text-secondary)] border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            aria-label="Open Command Palette"
            data-magnetic="true"
          >
            <span>Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-l4)] text-[10px] text-[var(--text-tertiary)]">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-l2)] transition-colors cursor-pointer"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            data-magnetic="true"
          >
            <span className="font-mono text-xs uppercase">{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>

          {/* Mobile Hamburger Drawer Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[var(--text-primary)] cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="font-mono text-xs">{isMobileMenuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Shell */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-[var(--bg-surface-l3)] border border-[var(--border-strong)] rounded-2xl p-6 shadow-2xl pointer-events-auto">
          <ul className="flex flex-col gap-4 text-base font-medium">
            {NAV_SECTIONS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    'block py-1 text-sm font-mono uppercase tracking-wider transition-colors',
                    activeSection === item.id
                      ? 'text-[var(--text-primary)] font-bold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

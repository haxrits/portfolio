import React from 'react';
import type { BaseComponentProps } from '@/types';
import { SectionRegistryProvider } from '@/context/SectionRegistryContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressBar } from './ScrollProgressBar';

export function GlobalLayoutWrapper({ children, className = '' }: BaseComponentProps): React.JSX.Element {
  return (
    <SectionRegistryProvider>
      <div className={`min-h-screen flex flex-col justify-between relative bg-[var(--bg-base)] text-[var(--text-primary)] ${className}`}>
        <ScrollProgressBar />
        <Navbar />
        <main id="main-content" className="flex-1 w-full pt-20">
          {children}
        </main>
        <Footer />
      </div>
    </SectionRegistryProvider>
  );
}

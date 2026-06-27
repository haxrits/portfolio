'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export interface SectionMeta {
  id: string;
  label: string;
}

interface SectionRegistryContextValue {
  registeredSections: SectionMeta[];
  registerSection: (meta: SectionMeta) => void;
  unregisterSection: (id: string) => void;
}

const SectionRegistryContext = createContext<SectionRegistryContextValue | undefined>(undefined);

export function SectionRegistryProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [registeredSections, setRegisteredSections] = useState<SectionMeta[]>([]);

  const registerSection = useCallback((meta: SectionMeta) => {
    setRegisteredSections((prev) => {
      if (prev.some((s) => s.id === meta.id)) return prev;
      return [...prev, meta];
    });
  }, []);

  const unregisterSection = useCallback((id: string) => {
    setRegisteredSections((prev) => prev.filter((s) => s.id !== id));
  }, []);

  return (
    <SectionRegistryContext.Provider
      value={{ registeredSections, registerSection, unregisterSection }}
    >
      {children}
    </SectionRegistryContext.Provider>
  );
}

export function useSectionRegistry() {
  const context = useContext(SectionRegistryContext);
  if (!context) {
    throw new Error('useSectionRegistry must be used within a SectionRegistryProvider');
  }
  return context;
}

import React from 'react';
import { GlobalLayoutWrapper } from '@/components/layout/GlobalLayoutWrapper';

export default function LoadingBoundary(): React.JSX.Element {
  return (
    <GlobalLayoutWrapper>
      <div className="min-h-[60vh] flex flex-col justify-center items-center text-center py-24">
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] animate-pulse">
          HYDRATING_SYSTEM_STATE...
        </div>
      </div>
    </GlobalLayoutWrapper>
  );
}

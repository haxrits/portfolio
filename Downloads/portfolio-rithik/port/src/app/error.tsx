'use client';

import React, { useEffect } from 'react';
import { GlobalLayoutWrapper } from '@/components/layout/GlobalLayoutWrapper';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): React.JSX.Element {
  useEffect(() => {
    // Log the error to an analytics or telemetry monitoring service
    console.error('SYSTEM_EXCEPTION_CAPTURED:', error);
  }, [error]);

  return (
    <GlobalLayoutWrapper>
      <div className="min-h-[60vh] flex flex-col justify-center items-center text-center py-24">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] mb-4">
          SYSTEM_EXCEPTION // RUNTIME_ERROR
        </span>
        <h1 className="text-3xl font-bold tracking-tight mb-2 text-[var(--text-primary)]">
          UNEXPECTED_SYSTEM_FAILURE
        </h1>
        <p className="text-[var(--text-secondary)] max-w-md mb-6">
          An unhandled application exception occurred. The system state has been preserved.
        </p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 text-sm font-medium rounded-md bg-[var(--text-primary)] text-[var(--bg-base)] transition-opacity hover:opacity-90 cursor-pointer"
        >
          REINTIALIZE_SYSTEM
        </button>
      </div>
    </GlobalLayoutWrapper>
  );
}

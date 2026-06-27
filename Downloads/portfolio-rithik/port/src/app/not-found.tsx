import React from 'react';
import { GlobalLayoutWrapper } from '@/components/layout/GlobalLayoutWrapper';

export default function NotFound(): React.JSX.Element {
  return (
    <GlobalLayoutWrapper>
      <div className="min-h-[60vh] flex flex-col justify-center items-center text-center py-24">
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] mb-4">
          ERROR_CODE // 404_ROUTE_NOT_FOUND
        </span>
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-[var(--text-primary)]">
          ROUTE_NOT_FOUND
        </h1>
        <p className="text-[var(--text-secondary)] max-w-md">
          The requested system route does not exist or has been relocated within the architecture.
        </p>
      </div>
    </GlobalLayoutWrapper>
  );
}

import React from 'react';
import { Flex } from '@/components/layout/Flex';
import { Small } from '@/components/ui/Typography';

export interface AcademicHighlightsProps {
  coursework: readonly string[];
  honors: readonly string[];
}

export function AcademicHighlights({ coursework, honors }: AcademicHighlightsProps): React.JSX.Element {
  return (
    <div className="space-y-[var(--space-4)] pt-2">
      {/* Coursework Tags */}
      {coursework.length > 0 && (
        <div className="space-y-2">
          <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
            RELEVANT_COMPUTER_SCIENCE_COURSEWORK
          </Small>
          <Flex gap="sm" wrap>
            {coursework.map((course) => (
              <span
                key={course}
                className="px-2.5 py-1 rounded-[var(--radius-sm)] bg-[var(--bg-surface-l2)] text-[var(--text-secondary)] text-xs font-mono border border-[var(--border-subtle)]"
              >
                {course}
              </span>
            ))}
          </Flex>
        </div>
      )}

      {/* Honors & Distinctions */}
      {honors.length > 0 && (
        <div className="pt-4 border-t border-[var(--border-subtle)]">
          <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block mb-2">
            ACADEMIC_HONORS_&_DISTINCTIONS
          </Small>
          <ul className="space-y-1.5 list-none pl-0 m-0">
            {honors.map((honor, idx) => (
              <li key={idx} className="text-xs text-[var(--text-primary)] font-sans flex items-start gap-2">
                <span className="text-[var(--text-tertiary)] font-mono select-none" aria-hidden="true">
                  ✓
                </span>
                <span>{honor}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

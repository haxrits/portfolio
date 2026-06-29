import React from 'react';
import type { EducationItem } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Flex } from '@/components/layout/Flex';
import { Heading2, Heading3, Paragraph, Small } from '@/components/ui/Typography';
import { EmptyState } from '@/components/ui/EmptyState';
import { AcademicHighlights } from './AcademicHighlights';

export interface EducationTimelineProps {
  items: readonly EducationItem[];
}

export function EducationTimeline({ items }: EducationTimelineProps): React.JSX.Element {
  return (
    <div className="space-y-[var(--space-6)]">
      <div className="flex justify-between items-end border-b border-[var(--border-subtle)] pb-4">
        <div>
          <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
            SUBSECTION_01 // ACADEMIC_TIMELINE
          </Small>
          <Heading2>Education & Academic Profile</Heading2>
        </div>
        <Badge variant="outline">DEGREE_VERIFIED</Badge>
      </div>

      {items.length > 0 ? (
        <div className="space-y-6">
          {items.map((edu) => (
            <Card key={edu.id} elevation="l1" className="p-[var(--space-8)]">
              <Flex justify="between" align="start" wrap className="gap-4 mb-[var(--space-4)]">
                <div>
                  <Heading3 className="text-xl text-[var(--text-primary)]">{edu.institution}</Heading3>
                  <Paragraph className="text-sm font-mono text-[var(--text-secondary)] font-semibold mt-1">
                    {edu.degree}
                  </Paragraph>
                </div>
                <Flex gap="sm" align="center" className="flex-col sm:flex-row items-start sm:items-center">
                  {edu.gpa && <Badge variant="dot">GPA: {edu.gpa}</Badge>}
                  <Small className="font-mono text-xs text-[var(--text-tertiary)] bg-[var(--bg-surface-l2)] px-2.5 py-1 rounded-[var(--radius-sm)] border border-[var(--border-subtle)]">
                    {edu.period}
                  </Small>
                </Flex>
              </Flex>

              <AcademicHighlights coursework={edu.coursework} honors={edu.honors} />
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          title="NO_EDUCATION_RECORDS"
          description="Education records are currently empty or undergoing official registry verification."
        />
      )}
    </div>
  );
}

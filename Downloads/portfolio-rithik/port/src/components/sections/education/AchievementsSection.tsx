import React from 'react';
import type { AchievementItem } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Flex } from '@/components/layout/Flex';
import { Heading3, Paragraph, Small } from '@/components/ui/Typography';
import { EmptyState } from '@/components/ui/EmptyState';

export interface AchievementsSectionProps {
  items: readonly AchievementItem[];
}

export function AchievementsSection({ items }: AchievementsSectionProps): React.JSX.Element {
  return (
    <div className="space-y-4">
      <Heading3 className="text-sm font-mono uppercase text-[var(--text-tertiary)]">
        // RECOGNITION_&_FELLOWSHIPS
      </Heading3>
      {items.length > 0 ? (
        items.map((ach) => (
          <Card key={ach.id} elevation="l2">
            <CardHeader>
              <Flex justify="between" align="center" className="w-full">
                <CardTitle className="text-base">{ach.title}</CardTitle>
                <Small className="font-mono text-[11px] text-[var(--text-tertiary)]">{ach.date}</Small>
              </Flex>
            </CardHeader>
            <CardContent className="space-y-2">
              <Paragraph className="text-xs font-semibold text-[var(--text-primary)]">
                {ach.organization}
              </Paragraph>
              <Paragraph className="text-xs text-[var(--text-secondary)]">{ach.description}</Paragraph>
            </CardContent>
          </Card>
        ))
      ) : (
        <EmptyState title="NO_ACHIEVEMENTS" description="Achievement entries are currently unlisted." />
      )}
    </div>
  );
}

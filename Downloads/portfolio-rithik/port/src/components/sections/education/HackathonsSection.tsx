import React from 'react';
import type { HackathonItem } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Flex } from '@/components/layout/Flex';
import { Heading3, Paragraph, Small } from '@/components/ui/Typography';
import { Link } from '@/components/ui/Link';
import { EmptyState } from '@/components/ui/EmptyState';

export interface HackathonsSectionProps {
  items: readonly HackathonItem[];
}

export function HackathonsSection({ items }: HackathonsSectionProps): React.JSX.Element {
  return (
    <div className="space-y-4">
      <Heading3 className="text-sm font-mono uppercase text-[var(--text-tertiary)]">
        // COMPETITIVE_HACKATHONS
      </Heading3>
      {items.length > 0 ? (
        items.map((hack) => (
          <Card key={hack.id} elevation="l2">
            <CardHeader>
              <Flex justify="between" align="center" className="w-full">
                <Badge variant="dot">{hack.award}</Badge>
                <Small className="font-mono text-[11px] text-[var(--text-tertiary)]">{hack.date}</Small>
              </Flex>
              <CardTitle className="text-base mt-2">{hack.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Paragraph className="text-xs font-semibold text-[var(--text-primary)]">
                Project: {hack.projectTitle}
              </Paragraph>
              <Paragraph className="text-xs text-[var(--text-secondary)]">{hack.summary}</Paragraph>
              {hack.repoUrl && (
                <div className="pt-2">
                  <Link href={hack.repoUrl} isExternal className="text-xs font-mono">
                    INSPECT_HACK_REPO ↗
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        ))
      ) : (
        <EmptyState title="NO_HACKATHONS" description="Hackathon entries are currently unlisted or in queue." />
      )}
    </div>
  );
}

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { ExperienceItem } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Heading3, Paragraph, Small, CodeText } from '@/components/ui/Typography';
import { Link } from '@/components/ui/Link';
import { Flex } from '@/components/layout/Flex';
import { FADE_UP_VARIANT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface ExperienceItemCardProps {
  item: ExperienceItem;
}

export function ExperienceItemCard({ item }: ExperienceItemCardProps): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="relative pl-6 sm:pl-8 border-l border-[var(--border-default)] last:border-l-transparent">
      {/* Editorial Timeline Node Marker */}
      <div className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--text-primary)] ring-4 ring-[var(--bg-base)]" />

      <Card elevation="l1" className="mb-[var(--space-8)] transition-all hover:border-[var(--border-strong)]">
        <div className="space-y-[var(--space-4)]">
          {/* Header Role, Company & Category Badge */}
          <Flex justify="between" align="start" wrap className="gap-2">
            <div>
              <Heading3 className="text-[var(--font-size-h3)] text-[var(--text-primary)]">
                {item.role}
              </Heading3>
              <Flex gap="sm" align="center" className="mt-1">
                {item.companyUrl ? (
                  <Link href={item.companyUrl} isExternal className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {item.company} ↗
                  </Link>
                ) : (
                  <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {item.company}
                  </span>
                )}
                <Small className="font-mono text-[var(--text-tertiary)]">• {item.location}</Small>
              </Flex>
            </div>

            <Flex gap="sm" align="center" className="flex-col sm:flex-row items-start sm:items-center">
              <Badge variant="outline">{item.category}</Badge>
              <time dateTime={item.startDate} className="font-mono text-xs text-[var(--text-tertiary)] bg-[var(--bg-surface-l2)] px-2.5 py-1 rounded-[var(--radius-sm)] border border-[var(--border-subtle)]">
                {item.period}
              </time>
            </Flex>
          </Flex>

          {/* Responsibilities & Engineering Contributions List */}
          <ul className="space-y-2 pt-2 list-none">
            {item.description.map((desc, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                <span className="text-[var(--text-tertiary)] font-mono select-none">↳</span>
                <span>{desc}</span>
              </li>
            ))}
          </ul>

          {/* Quantifiable Impact Metrics */}
          {item.impactMetrics.length > 0 && (
            <div className="p-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface-l2)] border border-[var(--border-subtle)] mt-4">
              <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block mb-1">
                VERIFIED_IMPACT_METRICS
              </Small>
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                {item.impactMetrics.map((metric, idx) => (
                  <CodeText key={idx} className="text-xs font-bold text-[var(--text-primary)]">
                    ✓ {metric}
                  </CodeText>
                ))}
              </div>
            </div>
          )}

          {/* Technologies Stack Cloud */}
          <Flex gap="sm" wrap className="pt-2">
            {item.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-[var(--radius-sm)] bg-[var(--bg-surface-l3)] text-[var(--text-secondary)] text-[11px] font-mono border border-[var(--border-subtle)]"
              >
                {tech}
              </span>
            ))}
          </Flex>
        </div>
      </Card>
    </motion.div>
  );
}

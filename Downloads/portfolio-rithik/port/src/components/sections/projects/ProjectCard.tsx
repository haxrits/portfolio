'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Heading2, Paragraph, Small, CodeText } from '@/components/ui/Typography';
import { Link } from '@/components/ui/Link';
import { Flex } from '@/components/layout/Flex';
import { ProjectImagePreview } from './ProjectImagePreview';

export interface ProjectCardProps {
  project: ProjectItem;
  isFeatured?: boolean;
}

export function ProjectCard({ project, isFeatured = false }: ProjectCardProps): React.JSX.Element {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <motion.div
      layout
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={isFeatured ? 'col-span-12' : 'col-span-12 md:col-span-6'}
    >
      <Card
        elevation={isFeatured ? 'l2' : 'l1'}
        isHoverable
        className="h-full flex flex-col justify-between group relative overflow-hidden"
      >
        <div className="space-y-[var(--space-6)]">
          {/* Header Metadata & Category Badge */}
          <Flex justify="between" align="center" className="w-full">
            <Badge variant={isFeatured ? 'dot' : 'outline'}>{project.category}</Badge>
            <CodeText className="text-[var(--text-tertiary)] text-[11px] font-mono">
              {project.architectureRole}
            </CodeText>
          </Flex>

          {/* Project Preview Thumbnail */}
          <ProjectImagePreview
            src="/og-template.png" // Standard static asset fallback for layout rendering
            alt={`Architecture preview for ${project.title}`}
            aspectRatio={isFeatured ? 'wide' : 'video'}
            isHovered={isHovered}
          />

          {/* Project Title & Overview Summary */}
          <div>
            <Heading2 className="group-hover:text-[var(--text-primary)] transition-colors text-[var(--font-size-h2)] mb-2">
              {project.title}
            </Heading2>
            <Paragraph className="text-xs text-[var(--text-secondary)] line-clamp-3">
              {project.summary}
            </Paragraph>
          </div>

          {/* Applied Tech Stack Tags */}
          <Flex gap="sm" wrap className="pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-[var(--radius-sm)] bg-[var(--bg-surface-l3)] text-[var(--text-secondary)] text-[11px] font-mono border border-[var(--border-subtle)]"
              >
                {tech}
              </span>
            ))}
          </Flex>

          {/* Quantifiable Benchmark Metrics Grid */}
          {project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[var(--border-subtle)]">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <Small className="text-[10px] font-mono text-[var(--text-tertiary)] uppercase block">
                    {m.label}
                  </Small>
                  <CodeText className="font-bold text-xs text-[var(--text-primary)]">{m.value}</CodeText>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Card Footer Actions & Case Study Link */}
        <Flex justify="between" align="center" className="pt-[var(--space-6)] mt-[var(--space-6)] border-t border-[var(--border-subtle)]">
          <Link href={`/projects/${project.slug}`} className="text-xs font-mono text-[var(--text-primary)] group-hover:underline">
            INSPECT_CASE_STUDY ➔
          </Link>
          <Flex gap="md">
            {project.demoUrl && (
              <Link href={project.demoUrl} isExternal className="text-[11px] font-mono">
                LIVE_DEMO ↗
              </Link>
            )}
            <Link href={project.repoUrl} isExternal className="text-[11px] font-mono">
              SOURCE ↗
            </Link>
          </Flex>
        </Flex>
      </Card>
    </motion.div>
  );
}

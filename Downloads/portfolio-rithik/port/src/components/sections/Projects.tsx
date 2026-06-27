'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ProjectItem, ProjectCategory } from '@/types';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProjectFilterBar } from './projects/ProjectFilterBar';
import { ProjectCard } from './projects/ProjectCard';
import { STAGGER_CONTAINER_VARIANT, FADE_UP_VARIANT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Architectural Infrastructure Sample Contracts (Strict Schema Alignment)
const SAMPLE_INFRASTRUCTURE_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'proj-1',
    slug: 'distributed-storage-engine',
    title: 'Distributed Storage Engine',
    category: 'Systems',
    featured: true,
    summary:
      'A high-throughput distributed key-value storage engine implemented in Go, featuring Raft consensus protocol, write-ahead logging (WAL), and LSM-tree storage architecture.',
    architectureRole: 'Systems Architect & Lead Developer',
    repoUrl: 'https://github.com',
    demoUrl: 'https://orion.dev',
    techStack: ['Go', 'Raft', 'gRPC', 'LSM-Tree', 'Docker'],
    metrics: [
      { label: 'THROUGHPUT', value: '120k ops/sec' },
      { label: 'P99_LATENCY', value: '1.2ms' },
    ],
    publishedAt: '2025-11-01',
  },
  {
    id: 'proj-2',
    slug: 'autonomous-ai-agent-core',
    title: 'Autonomous AI Agent Core',
    category: 'AI/ML',
    featured: false,
    summary:
      'An event-driven autonomous agent execution engine with streaming tool-calling protocol, real-time memory graph vector retrieval, and automated task decomposition.',
    architectureRole: 'AI Systems Engineer',
    repoUrl: 'https://github.com',
    techStack: ['TypeScript', 'Python', 'Vector DB', 'Next.js', 'WebSockets'],
    metrics: [
      { label: 'STREAM_LATENCY', value: '< 200ms' },
      { label: 'TASK_ACCURACY', value: '94.8%' },
    ],
    publishedAt: '2025-09-15',
  },
];

export function Projects(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = SAMPLE_INFRASTRUCTURE_PROJECTS.filter((project) => {
    if (activeCategory === 'All') return true;
    return project.category === activeCategory;
  });

  return (
    <SectionWrapper
      id="work"
      categoryTag="02 // PROOF OF WORK"
      title="Selected Engineering Projects"
      subtitle="Exhaustive case studies documenting production software architectures, system design tradeoffs, and verified performance benchmarks."
    >
      <Container>
        {/* Category Filter Controls Bar */}
        <ProjectFilterBar activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

        {/* Dynamic Projects Grid Infrastructure */}
        <motion.div
          layout
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-50px' }}
          id="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              <Grid cols={12} gap="lg">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} isFeatured={project.featured} />
                ))}
              </Grid>
            ) : (
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
                <EmptyState
                  title="NO_PROJECTS_FOUND"
                  description={`Zero verified production projects classified under the "${activeCategory}" domain taxonomy.`}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}

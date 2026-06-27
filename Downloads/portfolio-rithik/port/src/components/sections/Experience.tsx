'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { ExperienceItem } from '@/types';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Container } from '@/components/layout/Container';
import { ExperienceItemCard } from './experience/ExperienceItemCard';
import { STAGGER_CONTAINER_VARIANT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SAMPLE_EXPERIENCE_ITEMS: readonly ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Vercel / Edge Infrastructure',
    companyUrl: 'https://vercel.com',
    role: 'Software Engineering Intern',
    category: 'Internship',
    period: 'MAY 2025 — AUG 2025',
    startDate: '2025-05',
    endDate: '2025-08',
    location: 'San Francisco, CA',
    description: [
      'Engineered edge middleware routing algorithms to optimize static asset cache hits across globally distributed CDN nodes.',
      'Refactored serverless function cold-start initialization pipelines, improving time-to-first-byte (TTFB) performance benchmarks.',
      'Collaborated with core engineering teams to audit edge runtime API contracts and type safety boundaries.',
    ],
    impactMetrics: ['Reduced TTFB by 24%', 'Optimized cache hit ratio to 98.4%', 'Zero regression incidents'],
    techStack: ['TypeScript', 'Next.js', 'Rust', 'Edge Functions', 'WebAssembly'],
  },
  {
    id: 'exp-2',
    company: 'Open Source Distributed Systems',
    companyUrl: 'https://github.com',
    role: 'Core Systems Contributor',
    category: 'Community Contributions',
    period: 'JAN 2024 — PRESENT',
    startDate: '2024-01',
    location: 'Remote / Global',
    description: [
      'Authored pull requests optimizing garbage collection allocations in high-frequency message passing pipelines.',
      'Implemented property-based deterministic testing suites to verify lock-free concurrent queue implementations.',
      'Reviewed architectural design proposals (RFCs) for distributed consensus protocol synchronization.',
    ],
    impactMetrics: ['14 PRs merged across Tier-1 OSS repos', '38% memory allocation reduction'],
    techStack: ['Go', 'Rust', 'gRPC', 'Protobuf', 'Git'],
  },
];

export function Experience(): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="experience"
      categoryTag="03 // CREDIBILITY & TRACK RECORD"
      title="Professional Experience & Timeline"
      subtitle="Verifiable track record of software delivery, engineering contributions, and system benchmarks across high-impact technical environments."
    >
      <Container size="small">
        <motion.div
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-100px' }}
          className="pt-4"
        >
          {SAMPLE_EXPERIENCE_ITEMS.map((item) => (
            <ExperienceItemCard key={item.id} item={item} />
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}

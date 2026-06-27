'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { SkillItem } from '@/types';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Flex } from '@/components/layout/Flex';
import { Heading2, Heading3, Paragraph, Small, CodeText } from '@/components/ui/Typography';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Divider } from '@/components/ui/Divider';
import { STAGGER_CONTAINER_VARIANT, FADE_UP_VARIANT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const CORE_TECHNOLOGIES: readonly SkillItem[] = [
  { name: 'TypeScript / JavaScript', category: 'Core Technologies', context: 'Primary Language // Production' },
  { name: 'Go (Golang)', category: 'Core Technologies', context: 'Systems Systems // Microservices' },
  { name: 'Rust', category: 'Core Technologies', context: 'Memory-Safe Systems // WASM' },
  { name: 'React 19 / Next.js 15', category: 'Core Technologies', context: 'Full-Stack Architecture' },
  { name: 'PostgreSQL / SQL', category: 'Core Technologies', context: 'Relational Schema Design' },
  { name: 'Redis / LSM-Trees', category: 'Core Technologies', context: 'Caching & Key-Value Storage' },
  { name: 'Docker / Kubernetes', category: 'Core Technologies', context: 'Containerization & Orchestration' },
  { name: 'Linux / Unix OS', category: 'Core Technologies', context: 'Kernel Telemetry & POSIX' },
] as const;

const ENGINEERING_PRACTICES: readonly SkillItem[] = [
  { name: 'Distributed System Design', category: 'Engineering Practices', context: 'CAP Theorem & Raft Consensus' },
  { name: 'Automated CI/CD Pipelines', category: 'Engineering Practices', context: 'GitHub Actions & Gate Targets' },
  { name: 'Property-Based Testing', category: 'Engineering Practices', context: 'Vitest & Playwright E2E' },
  { name: 'WCAG 2.1 AAA Accessibility', category: 'Engineering Practices', context: 'Keyboard Traps & Screen Readers' },
  { name: 'Performance Optimization', category: 'Engineering Practices', context: 'Zero CLS & Hardware Acceleration' },
  { name: 'Type-Safe API Contracts', category: 'Engineering Practices', context: 'gRPC, Protobuf & REST' },
] as const;

const CURRENTLY_LEARNING: readonly SkillItem[] = [
  {
    name: 'eBPF Kernel Observability',
    category: 'Currently Learning',
    context: 'Q3 2026 ROADMAP',
    description: 'Tracing Linux kernel syscall packets without dynamic kernel module modification.',
  },
  {
    name: 'WASM System Interfaces (WASI)',
    category: 'Currently Learning',
    context: 'Q4 2026 ROADMAP',
    description: 'Sandboxed server-side WebAssembly execution boundaries for edge compute isolation.',
  },
] as const;

export function Skills(): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="skills"
      categoryTag="04 // TECHNICAL TAXONOMY"
      title="Technology Ecosystem & Competencies"
      subtitle="Structured breakdown of core technologies, operational engineering practices, and active technical learning roadmaps."
    >
      <Container>
        <motion.div
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-[var(--space-16)]"
        >
          {/* GROUP 1: CORE TECHNOLOGIES */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-[var(--space-6)]">
            <div className="flex justify-between items-end border-b border-[var(--border-subtle)] pb-4">
              <div>
                <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
                  DOMAIN_01 // CORE_TOOLS
                </Small>
                <Heading2>Core Technologies</Heading2>
              </div>
              <Badge variant="outline">PRODUCTION_VERIFIED</Badge>
            </div>

            <Grid cols={4} gap="md">
              {CORE_TECHNOLOGIES.map((skill) => (
                <Card key={skill.name} elevation="l1" isHoverable className="p-[var(--space-4)]">
                  <CodeText className="font-bold text-sm text-[var(--text-primary)] block mb-1">
                    {skill.name}
                  </CodeText>
                  <Small className="text-[10px] font-mono text-[var(--text-tertiary)] block">
                    {skill.context}
                  </Small>
                </Card>
              ))}
            </Grid>
          </motion.div>

          {/* GROUP 2: ENGINEERING PRACTICES */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-[var(--space-6)]">
            <div className="flex justify-between items-end border-b border-[var(--border-subtle)] pb-4">
              <div>
                <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
                  DOMAIN_02 // METHODOLOGY
                </Small>
                <Heading2>Engineering Practices</Heading2>
              </div>
              <Badge variant="outline">ARCHITECTURAL_DISCIPLINE</Badge>
            </div>

            <Grid cols={3} gap="md">
              {ENGINEERING_PRACTICES.map((practice) => (
                <Card key={practice.name} elevation="l1" isHoverable className="p-[var(--space-6)]">
                  <Heading3 className="text-base mb-1">{practice.name}</Heading3>
                  <Small className="text-xs font-mono text-[var(--text-tertiary)] block">
                    {practice.context}
                  </Small>
                </Card>
              ))}
            </Grid>
          </motion.div>

          <Divider variant="subtle" />

          {/* GROUP 3: CURRENTLY LEARNING (ROADMAP) */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-[var(--space-6)]">
            <div>
              <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
                DOMAIN_03 // ACTIVE_RESEARCH
              </Small>
              <Heading2>Currently Learning & Roadmap</Heading2>
              <Paragraph className="mt-2 max-w-2xl text-xs text-[var(--text-secondary)]">
                Proactive exploration of emerging systems paradigms presented as a continuous engineering growth roadmap.
              </Paragraph>
            </div>

            <Grid cols={2} gap="lg">
              {CURRENTLY_LEARNING.map((item) => (
                <Card key={item.name} elevation="l2" className="border-[var(--border-strong)]">
                  <CardHeader>
                    <Flex justify="between" align="center" className="w-full">
                      <CardTitle className="text-base">{item.name}</CardTitle>
                      <Badge variant="dot">{item.context}</Badge>
                    </Flex>
                  </CardHeader>
                  <CardContent>
                    <Paragraph className="text-xs text-[var(--text-secondary)]">
                      {item.description}
                    </Paragraph>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </motion.div>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}

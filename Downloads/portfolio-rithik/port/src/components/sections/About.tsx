'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Heading1, Heading2, Heading3, Lead, Paragraph, Small, CodeText } from '@/components/ui/Typography';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Divider } from '@/components/ui/Divider';
import { FADE_UP_VARIANT, STAGGER_CONTAINER_VARIANT, MOTION_TOKENS } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface EngineeringTenet {
  id: string;
  title: string;
  summary: string;
  details: string;
}

const ENGINEERING_TENETS: readonly EngineeringTenet[] = [
  {
    id: 'tenet-1',
    title: '01. Performance as a Core Constraint',
    summary: 'Execution latency and memory footprint are fundamental user experience features.',
    details:
      'Performance is built into daily development rather than retrofitted post-launch. I optimize bundle boundaries, minimize garbage collection allocations, and rely on deterministic caching layers to guarantee instant interaction response times.',
  },
  {
    id: 'tenet-2',
    title: '02. Type Safety Above All',
    summary: 'Compile-time verification eliminates entire classes of runtime production failures.',
    details:
      'I enforce strict TypeScript mode with zero implicit or explicit any types. Clear data schemas and immutable contracts ensure system interfaces remain predictable across multi-engineer codebases.',
  },
  {
    id: 'tenet-3',
    title: '03. Composition Over Indirection',
    summary: 'Explicit, composable primitives yield maintainable architectures without magic.',
    details:
      'Complex abstractions introduce cognitive overhead. I design software using small, single-responsibility components connected via explicit props and slots, avoiding hidden global state or heavy framework magic.',
  },
] as const;

const KEY_METRICS = [
  { label: 'SYSTEM_UPTIME_TARGET', value: '99.99%' },
  { label: 'TYPE_COVERAGE_STANDARD', value: '100%' },
  { label: 'PRODUCTION_DEPLOYMENTS', value: '25+' },
] as const;

export function About(): React.JSX.Element {
  const [expandedTenet, setExpandedTenet] = useState<string | null>('tenet-1');
  const shouldReduceMotion = useReducedMotion();

  const toggleTenet = (id: string): void => {
    setExpandedTenet((prev) => (prev === id ? null : id));
  };

  return (
    <SectionWrapper id="about" categoryTag="01 // PHILOSOPHY & MINDSET">
      <Container>
        <motion.div
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-100px' }}
        >
          <Grid cols={12} gap="lg">
            {/* Left 5 Columns: Sticky Title, Manifesto, Metrics */}
            <div className="col-span-12 lg:col-span-5 space-y-[var(--space-8)] lg:sticky lg:top-28 lg:self-start">
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
                <Heading1>Why I Build Software</Heading1>
                <Lead className="mt-[var(--space-4)]">
                  Architecting resilient digital systems through mathematical precision, deterministic type safety, and uncompromising user experience.
                </Lead>
              </motion.div>

              {/* Minimal Meaningful Metrics Card */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
                <Card elevation="l1" className="border-[var(--border-default)]">
                  <CardHeader>
                    <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono">
                      ENGINEERING_METRICS
                    </Small>
                    <CardTitle className="text-base">Operational Benchmarks</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {KEY_METRICS.map((metric) => (
                      <div key={metric.label} className="flex justify-between items-center py-1.5 border-b border-[var(--border-subtle)] last:border-none">
                        <Small className="font-mono text-[11px] text-[var(--text-tertiary)]">{metric.label}</Small>
                        <CodeText className="font-bold text-[var(--text-primary)]">{metric.value}</CodeText>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Right 7 Columns: Biography, Tenets Accordion, Focus */}
            <div className="col-span-12 lg:col-span-7 space-y-[var(--space-12)]">
              {/* Personal Introduction & Background */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-[var(--space-4)]">
                <Heading2 className="text-[var(--font-size-h2)]">Craftsmanship & Systems Thinking</Heading2>
                <Paragraph>
                  My engineering journey is driven by a fascination with underlying computer systems and software architecture. Rather than relying on high-level framework abstractions without understanding their operational cost, I focus on building software from first principles—evaluating data structures, memory allocations, and network throughput.
                </Paragraph>
                <Paragraph>
                  I approach software development as a rigorous discipline. Every module must serve an explicit purpose, every state transition must be predictable, and every user interface must respond instantly without cognitive friction.
                </Paragraph>
              </motion.div>

              <Divider variant="subtle" />

              {/* Core Engineering Tenets Accordion */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-[var(--space-6)]">
                <div>
                  <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-2">
                    CORE_TENETS // GUIDING_PRINCIPLES
                  </Small>
                  <Heading3>Architectural Principles</Heading3>
                </div>

                <div className="space-y-4">
                  {ENGINEERING_TENETS.map((tenet) => {
                    const isExpanded = expandedTenet === tenet.id;
                    return (
                      <div
                        key={tenet.id}
                        className="border border-[var(--border-default)] rounded-[var(--radius-md)] bg-[var(--bg-surface-l1)] overflow-hidden transition-colors hover:border-[var(--border-strong)]"
                      >
                        <button
                          onClick={() => toggleTenet(tenet.id)}
                          className="w-full text-left p-[var(--space-6)] flex items-center justify-between cursor-pointer focus-visible:outline-none"
                          aria-expanded={isExpanded}
                        >
                          <div>
                            <CodeText className="text-[var(--text-primary)] font-semibold block mb-1">
                              {tenet.title}
                            </CodeText>
                            <Small className="text-[var(--text-secondary)] block">{tenet.summary}</Small>
                          </div>
                          <span className="font-mono text-sm text-[var(--text-tertiary)] ml-4">
                            {isExpanded ? '−' : '+'}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                              transition={{ duration: MOTION_TOKENS.duration.standard, ease: MOTION_TOKENS.easing.easeOutExpo }}
                            >
                              <div className="px-[var(--space-6)] pb-[var(--space-6)] pt-0 border-t border-[var(--border-subtle)] mt-2">
                                <Paragraph className="text-xs pt-4 text-[var(--text-secondary)] leading-relaxed">
                                  {tenet.details}
                                </Paragraph>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <Divider variant="subtle" />

              {/* Current Focus, Academic Background, Career Objective */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card elevation="l2">
                  <CardHeader>
                    <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono">
                      ACADEMIC_FOUNDATION
                    </Small>
                    <CardTitle className="text-base">Computer Science B.S.</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Paragraph className="text-xs">
                      Rigorous coursework in Data Structures, Algorithms, Distributed Operating Systems, and Compiler Design. Focus on high-throughput systems.
                    </Paragraph>
                  </CardContent>
                </Card>

                <Card elevation="l2">
                  <CardHeader>
                    <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono">
                      CURRENT_FOCUS
                    </Small>
                    <CardTitle className="text-base">Distributed Consensus</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Paragraph className="text-xs">
                      Deep diving into Raft consensus protocols, edge computing architectures, and zero-allocation memory pools in Rust and Go.
                    </Paragraph>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Smooth Narrative Transition to Projects */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="pt-4">
                <div className="p-6 rounded-[var(--radius-md)] bg-[var(--bg-surface-l2)] border border-[var(--border-default)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
                      NEXT_PHASE // PROOF_OF_WORK
                    </Small>
                    <Paragraph className="text-sm font-medium text-[var(--text-primary)]">
                      Explore how these principles translate into production systems.
                    </Paragraph>
                  </div>
                  <Badge variant="outline">
                    PROJECTS_GRID ➔
                  </Badge>
                </div>
              </motion.div>
            </div>
          </Grid>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}

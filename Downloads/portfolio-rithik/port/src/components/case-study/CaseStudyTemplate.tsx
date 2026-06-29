'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '@/types';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Flex } from '@/components/layout/Flex';
import { Display, Heading2, Heading3, Lead, Paragraph, Small, CodeText } from '@/components/ui/Typography';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { Link } from '@/components/ui/Link';
import { ProjectImagePreview } from '@/components/sections/projects/ProjectImagePreview';
import { FADE_UP_VARIANT, STAGGER_CONTAINER_VARIANT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface CaseStudyData extends ProjectItem {
  contextOverview: string;
  problemStatement: string;
  systemConstraints: readonly string[];
  userResearch: string;
  highLevelArchitecture: string;
  systemDesignDetails: string;
  keyEngineeringDecisions: readonly { title: string; rationale: string }[];
  architecturalTradeoffs: readonly { decision: string; tradeOff: string }[];
  codeHighlightSnippet?: { language: string; code: string; explanation: string };
  technicalChallenges: readonly string[];
  performanceOptimizations: readonly string[];
  accessibilityStandards: readonly string[];
  testingStrategy: string;
  lessonsLearned: readonly string[];
  futureRoadmap: readonly string[];
  verifiedImpact: string;
}

export interface CaseStudyTemplateProps {
  data: CaseStudyData;
}

export function CaseStudyTemplate({ data }: CaseStudyTemplateProps): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();

  return (
    <article className="py-[var(--space-16)] lg:py-[var(--space-24)]">
      <Container size="small">
        <motion.div
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'visible'}
          className="space-y-[var(--space-12)]"
        >
          {/* Back Navigation Breadcrumb */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
            <Link href="/#work" className="font-mono text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
              ← RETURN_TO_PROJECTS_GRID
            </Link>
          </motion.div>

          {/* 01. Case Study Header & Overview */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
            <Flex gap="sm" align="center">
              <Badge variant="dot">{data.category}</Badge>
              <Small className="font-mono text-[var(--text-tertiary)]">• {data.publishedAt}</Small>
            </Flex>
            <Display as="h1">{data.title}</Display>
            <Lead>{data.summary}</Lead>
          </motion.div>

          {/* Action Callouts */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
            <Flex gap="md" wrap>
              {data.demoUrl && (
                <Link href={data.demoUrl} isExternal isMagnetic className="no-underline hover:no-underline">
                  <Button variant="primary" size="md" className="font-mono">
                    LAUNCH_LIVE_DEMO ↗
                  </Button>
                </Link>
              )}
              <Link href={data.repoUrl} isExternal isMagnetic className="no-underline hover:no-underline">
                <Button variant="outline" size="md" className="font-mono">
                  INSPECT_SOURCE_CODE ↗
                </Button>
              </Link>
            </Flex>
          </motion.div>

          {/* 02. Hero Image Presentation */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
            <ProjectImagePreview
              src="/og-template.png"
              alt={`Architecture diagram for ${data.title}`}
              aspectRatio="wide"
            />
          </motion.div>

          {/* 03. Context & Metadata Card Grid */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
            <Card elevation="l2">
              <Grid cols={3} gap="md">
                <div>
                  <Small className="font-mono uppercase text-[10px] text-[var(--text-tertiary)] block">ROLE</Small>
                  <CodeText className="font-bold text-xs">{data.architectureRole}</CodeText>
                </div>
                <div>
                  <Small className="font-mono uppercase text-[10px] text-[var(--text-tertiary)] block">CATEGORY</Small>
                  <CodeText className="font-bold text-xs">{data.category}</CodeText>
                </div>
                <div>
                  <Small className="font-mono uppercase text-[10px] text-[var(--text-tertiary)] block">TECH_STACK</Small>
                  <CodeText className="font-bold text-xs">{data.techStack.slice(0, 3).join(', ')}</CodeText>
                </div>
              </Grid>
            </Card>
          </motion.div>

          <Divider />

          {/* 04. Problem Statement & Context */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
            <Small className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] block">
              01 // PROBLEM_STATEMENT
            </Small>
            <Heading2>The Architectural Challenge</Heading2>
            <Paragraph>{data.problemStatement}</Paragraph>
            <Paragraph>{data.contextOverview}</Paragraph>
          </motion.div>

          {/* 05. System Constraints */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
            <Small className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] block">
              02 // SYSTEM_CONSTRAINTS
            </Small>
            <Heading3>Operational Boundaries</Heading3>
            <ul className="list-disc list-inside space-y-2 text-xs text-[var(--text-secondary)] font-sans">
              {data.systemConstraints.map((constraint, i) => (
                <li key={i}>{constraint}</li>
              ))}
            </ul>
          </motion.div>

          <Divider />

          {/* 06. High-Level Architecture & System Design */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
            <Small className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] block">
              03 // SYSTEM_ARCHITECTURE
            </Small>
            <Heading2>Engineering Blueprint</Heading2>
            <Paragraph>{data.highLevelArchitecture}</Paragraph>
            <Paragraph>{data.systemDesignDetails}</Paragraph>
          </motion.div>

          {/* 07. Key Engineering Decisions */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
            <Heading3>Key Engineering Rationale</Heading3>
            <Grid cols={2} gap="md">
              {data.keyEngineeringDecisions.map((dec, i) => (
                <Card key={i} elevation="l1">
                  <CardHeader>
                    <CardTitle className="text-sm">{dec.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Paragraph className="text-xs">{dec.rationale}</Paragraph>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </motion.div>

          {/* 08. Architectural Tradeoffs */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
            <Heading3>Tradeoffs & Compromises</Heading3>
            <div className="space-y-3">
              {data.architecturalTradeoffs.map((t, i) => (
                <div key={i} className="p-4 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface-l1)]">
                  <CodeText className="font-bold block text-xs mb-1 text-[var(--text-primary)]">Sacrificed: {t.decision}</CodeText>
                  <Paragraph className="text-xs text-[var(--text-secondary)]">{t.tradeOff}</Paragraph>
                </div>
              ))}
            </div>
          </motion.div>

          <Divider />

          {/* 09. Core Code Implementation Highlight */}
          {data.codeHighlightSnippet && (
            <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
              <Small className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] block">
                04 // IMPLEMENTATION_HIGHLIGHT
              </Small>
              <Heading2>Core Module Snippet</Heading2>
              <Paragraph>{data.codeHighlightSnippet.explanation}</Paragraph>
              <pre className="p-4 rounded-[var(--radius-md)] bg-[var(--bg-surface-l3)] border border-[var(--border-strong)] overflow-x-auto text-xs font-mono text-[var(--text-primary)]">
                <code>{data.codeHighlightSnippet.code}</code>
              </pre>
            </motion.div>
          )}

          {/* 10. Performance Benchmarks & Verified Outcomes */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-4">
            <Small className="font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] block">
              05 // VERIFIED_OUTCOME
            </Small>
            <Heading2>Empirical Results & Business Impact</Heading2>
            <Paragraph>{data.verifiedImpact}</Paragraph>
          </motion.div>

          {/* Concluding Action */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="pt-8">
            <Divider variant="strong" />
            <Flex justify="between" align="center" className="pt-4">
              <Link href="/#work" className="font-mono text-xs text-[var(--text-primary)]">
                ← BACK_TO_PROJECTS_GRID
              </Link>
            </Flex>
          </motion.div>
        </motion.div>
      </Container>
    </article>
  );
}

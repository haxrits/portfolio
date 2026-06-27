'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site.config';
import { useUIStore } from '@/lib/store';
import { useLenisScroll } from '@/hooks/useLenisScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Flex } from '@/components/layout/Flex';
import { Display, Lead, Paragraph, Small, CodeText } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Link } from '@/components/ui/Link';
import { IconWrapper } from '@/components/ui/IconWrapper';
import { FADE_UP_VARIANT, STAGGER_CONTAINER_VARIANT, MOTION_TOKENS } from '@/lib/motion';

const ROLES = [
  'Systems Engineer',
  'Full-Stack Architect',
  'Distributed Systems Lead',
  'Open Source Contributor',
] as const;

export function Hero(): React.JSX.Element {
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const { setCmdKOpen } = useUIStore();
  const { scrollTo } = useLenisScroll();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleViewWork = (e: React.MouseEvent): void => {
    e.preventDefault();
    scrollTo('work');
  };

  return (
    <SectionWrapper id="hero" className="min-h-[calc(100vh-5rem)] flex flex-col justify-center border-none py-12 lg:py-20">
      {/* Background Precision Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-subtle)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-subtle)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none -z-10" />

      <Container>
        <motion.div
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'visible'}
        >
          <Grid cols={12} gap="lg" className="items-center">
            {/* Left 8 Columns: Headline, Role Ticker, Bio, CTAs */}
            <div className="col-span-12 lg:col-span-8 flex flex-col items-start space-y-[var(--space-6)]">
              {/* Availability Badge */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
                <Badge variant="dot">
                  {SITE_CONFIG.author.availability}
                </Badge>
              </motion.div>

              {/* Editorial Headline */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="w-full">
                <Display as="h1" className="tracking-[var(--letter-spacing-display)]">
                  {SITE_CONFIG.author.name}
                </Display>
                
                {/* Dynamic Slot-Machine Role Ticker */}
                <div className="h-10 sm:h-12 overflow-hidden relative mt-2 flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={roleIndex}
                      initial={shouldReduceMotion ? { opacity: 1 } : { y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { y: -20, opacity: 0 }}
                      transition={{ duration: MOTION_TOKENS.duration.standard, ease: MOTION_TOKENS.easing.easeOutExpo }}
                      className="font-mono text-[var(--font-size-h2)] font-semibold text-[var(--text-tertiary)] flex items-center gap-2"
                    >
                      <span className="text-[var(--text-disabled)] font-normal">&gt;</span>
                      <span>{ROLES[roleIndex]}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* High-Impact Value Statement */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="max-w-2xl">
                <Lead>
                  {SITE_CONFIG.author.bio}
                </Lead>
              </motion.div>

              {/* Action Buttons Group */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="pt-2">
                <Flex gap="md" wrap className="items-center">
                  <Button variant="primary" size="lg" isMagnetic onClick={handleViewWork}>
                    <span>View Selected Work</span>
                    <span aria-hidden="true">↓</span>
                  </Button>

                  <Button variant="secondary" size="lg" isMagnetic onClick={() => setCmdKOpen(true)}>
                    <span>Execute Cmd+K</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface-l4)] text-[10px] font-mono text-[var(--text-tertiary)]">
                      ⌘K
                    </kbd>
                  </Button>
                </Flex>
              </motion.div>

              {/* Social Platform Link Cloud */}
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="pt-4 border-t border-[var(--border-subtle)] w-full max-w-md">
                <Flex gap="lg" className="items-center">
                  <Small className="uppercase tracking-widest text-[var(--text-disabled)] font-mono text-[11px]">
                    CONNECT //
                  </Small>
                  <Link href={SITE_CONFIG.author.social.github} isExternal isMagnetic className="text-xs font-mono">
                    GITHUB ↗
                  </Link>
                  <Link href={SITE_CONFIG.author.social.linkedin} isExternal isMagnetic className="text-xs font-mono">
                    LINKEDIN ↗
                  </Link>
                  <Link href={SITE_CONFIG.author.social.twitter} isExternal isMagnetic className="text-xs font-mono">
                    X.COM ↗
                  </Link>
                </Flex>
              </motion.div>
            </div>

            {/* Right 4 Columns: Technical Telemetry Quick Stats Card */}
            <div className="col-span-12 lg:col-span-4 mt-8 lg:mt-0">
              <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
                <Card elevation="l2" className="relative overflow-hidden border-[var(--border-default)]">
                  <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <CodeText className="text-6xl font-bold">01</CodeText>
                  </div>
                  
                  <CardHeader>
                    <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono">
                      SYSTEM_TELEMETRY
                    </Small>
                    <CardTitle className="text-lg">Candidate Profile</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4 text-xs font-mono">
                    <div className="flex justify-between items-center py-2 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-tertiary)]">LOCATION</span>
                      <span className="text-[var(--text-primary)] font-medium">{SITE_CONFIG.author.location}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-tertiary)]">TIMEZONE</span>
                      <span className="text-[var(--text-primary)] font-medium">{SITE_CONFIG.author.timezone}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-[var(--border-subtle)]">
                      <span className="text-[var(--text-tertiary)]">CORE_STACK</span>
                      <span className="text-[var(--text-primary)] font-medium">TS / Go / React</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-[var(--text-tertiary)]">ARCHITECTURE</span>
                      <span className="text-[var(--text-primary)] font-medium">Distributed / Edge</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </Grid>
        </motion.div>

        {/* Scroll Indicator Hint */}
        <div className="mt-16 lg:mt-24 flex justify-center">
          <button
            onClick={handleViewWork}
            className="flex flex-col items-center gap-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer group"
            aria-label="Scroll down to work section"
          >
            <Small className="font-mono text-[11px] uppercase tracking-widest">EXPLORE_SYSTEM</Small>
            <div className="w-[1px] h-8 bg-[var(--border-strong)] relative overflow-hidden">
              <div className="w-full h-1/2 bg-[var(--text-primary)] animate-bounce" />
            </div>
          </button>
        </div>
      </Container>
    </SectionWrapper>
  );
}

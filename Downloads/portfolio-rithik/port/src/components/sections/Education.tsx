'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Divider } from '@/components/ui/Divider';
import { Badge } from '@/components/ui/Badge';
import { Heading2, Small } from '@/components/ui/Typography';
import { STAGGER_CONTAINER_VARIANT, FADE_UP_VARIANT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import { EDUCATION_DATA, CERTIFICATE_DATA, HACKATHON_DATA, ACHIEVEMENT_DATA } from '@/content/education';
import { EducationTimeline } from './education/EducationTimeline';
import { CertificationsGrid } from './education/CertificationsGrid';
import { HackathonsSection } from './education/HackathonsSection';
import { AchievementsSection } from './education/AchievementsSection';

export function Education(): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="education"
      categoryTag="05 // ACADEMIC & VERIFIED CREDENTIALS"
      title="Education, Achievements & Credentials"
      subtitle="Formal computer science foundation, verified cloud certifications, competitive hackathon awards, and academic honors."
    >
      <Container>
        <motion.div
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-[var(--space-16)]"
        >
          {/* SUBSECTION 1: EDUCATION TIMELINE & ACADEMIC HIGHLIGHTS */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
            <EducationTimeline items={EDUCATION_DATA} />
          </motion.div>

          <Divider variant="subtle" />

          {/* SUBSECTION 2: CERTIFICATIONS & FUTURE ROADMAP */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
            <CertificationsGrid items={CERTIFICATE_DATA} />
          </motion.div>

          <Divider variant="subtle" />

          {/* SUBSECTION 3: HACKATHONS & ACHIEVEMENTS */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT} className="space-y-[var(--space-6)]">
            <div className="flex justify-between items-end border-b border-[var(--border-subtle)] pb-4">
              <div>
                <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
                  SUBSECTION_03 // COMPETITIONS_&_AWARDS
                </Small>
                <Heading2>Hackathons & Achievements</Heading2>
              </div>
              <Badge variant="outline">RAPID_BUILDING</Badge>
            </div>

            <Grid cols={2} gap="lg">
              <HackathonsSection items={HACKATHON_DATA} />
              <AchievementsSection items={ACHIEVEMENT_DATA} />
            </Grid>
          </motion.div>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}

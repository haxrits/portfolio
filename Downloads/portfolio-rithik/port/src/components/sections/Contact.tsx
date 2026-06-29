'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Divider } from '@/components/ui/Divider';
import { Heading2, Heading3, Paragraph, Small } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { STAGGER_CONTAINER_VARIANT, FADE_UP_VARIANT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SITE_CONFIG } from '@/config/site.config';
import { ContactInfo } from './contact/ContactInfo';
import { ContactForm } from './contact/ContactForm';

/**
 * Contact — Full-section contact experience.
 * Final conversion point: encourages recruiter/collaborator action
 * with calm, premium, intentional design.
 */
export function Contact(): React.JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const { author } = SITE_CONFIG;

  return (
    <SectionWrapper
      id="contact"
      categoryTag="06 // LET'S CONNECT"
      title="Get In Touch"
      subtitle="Open to full-time roles, engineering collaborations, and open-source partnerships. Let's build something exceptional."
    >
      <Container>
        <motion.div
          variants={shouldReduceMotion ? undefined : STAGGER_CONTAINER_VARIANT}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-[var(--space-12)]"
        >
          {/* Primary CTA Block */}
          <motion.div
            variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}
            className="text-center max-w-2xl mx-auto space-y-[var(--space-6)]"
          >
            <Heading2 className="text-3xl md:text-4xl lg:text-5xl leading-tight">
              Ready to discuss your next project?
            </Heading2>
            <Paragraph className="text-base text-[var(--text-secondary)] max-w-lg mx-auto">
              Whether you&apos;re building a product, scaling infrastructure, or looking for an engineer who cares deeply about craft — I&apos;d love to hear from you.
            </Paragraph>
            <div className="pt-[var(--space-2)]">
              <a href={`mailto:${author.email}`}>
                <Button variant="primary" size="lg" isMagnetic className="font-mono">
                  OPEN_MAIL_CLIENT →
                </Button>
              </a>
            </div>
          </motion.div>

          <Divider variant="subtle" />

          {/* Two-Column Layout: Info + Form */}
          <motion.div variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}>
            <div className="flex justify-between items-end border-b border-[var(--border-subtle)] pb-4 mb-[var(--space-8)]">
              <div>
                <Small className="uppercase tracking-widest text-[var(--text-tertiary)] font-mono block mb-1">
                  CONTACT_CHANNELS & FORM
                </Small>
                <Heading3 className="text-lg">Direct Access Points</Heading3>
              </div>
              <Badge variant="outline">OPEN_FOR_OPPORTUNITIES</Badge>
            </div>

            <Grid cols={2} gap="lg">
              {/* Left: Contact Info Panel */}
              <ContactInfo />

              {/* Right: Contact Form */}
              <ContactForm />
            </Grid>
          </motion.div>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}

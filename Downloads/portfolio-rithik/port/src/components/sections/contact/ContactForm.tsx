'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { TextArea } from '@/components/ui/TextArea';
import { FormLabel } from '@/components/ui/FormLabel';
import { Button } from '@/components/ui/Button';
import { Small } from '@/components/ui/Typography';
import { useContactForm } from '@/hooks/useContactForm';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { FADE_UP_VARIANT } from '@/lib/motion';

/**
 * ContactForm — A minimal, accessible contact form with inline validation,
 * status feedback, and reduced-motion support.
 */
export function ContactForm(): React.JSX.Element {
  const { formData, errors, status, handleChange, handleSubmit } = useContactForm();
  const shouldReduceMotion = useReducedMotion();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    handleSubmit();
  };

  return (
    <div className="space-y-[var(--space-4)]">
      <Small className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block">
        OPTIONAL_MESSAGE_FORM
      </Small>

      <form onSubmit={onSubmit} noValidate className="space-y-[var(--space-4)]">
        {/* Name Field */}
        <div>
          <FormLabel htmlFor="contact-name" isRequired>
            Name
          </FormLabel>
          <Input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('name', e.target.value)}
            isError={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            disabled={status === 'submitting'}
            autoComplete="name"
          />
          {errors.name && (
            <span
              id="contact-name-error"
              className="text-[var(--font-size-small)] leading-[var(--line-height-small)] text-red-500 mt-1 block font-sans"
              role="alert"
            >
              {errors.name}
            </span>
          )}
        </div>

        {/* Email Field */}
        <div>
          <FormLabel htmlFor="contact-email" isRequired>
            Email
          </FormLabel>
          <Input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@domain.com"
            value={formData.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('email', e.target.value)}
            isError={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            disabled={status === 'submitting'}
            autoComplete="email"
          />
          {errors.email && (
            <span
              id="contact-email-error"
              className="text-[var(--font-size-small)] leading-[var(--line-height-small)] text-red-500 mt-1 block font-sans"
              role="alert"
            >
              {errors.email}
            </span>
          )}
        </div>

        {/* Message Field */}
        <div>
          <FormLabel htmlFor="contact-message" isRequired>
            Message
          </FormLabel>
          <TextArea
            id="contact-message"
            name="message"
            placeholder="What would you like to discuss?"
            value={formData.message}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange('message', e.target.value)}
            isError={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            disabled={status === 'submitting'}
            rows={5}
          />
          {errors.message && (
            <span
              id="contact-message-error"
              className="text-[var(--font-size-small)] leading-[var(--line-height-small)] text-red-500 mt-1 block font-sans"
              role="alert"
            >
              {errors.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-[var(--space-2)]">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full font-mono"
            disabled={status === 'submitting'}
            isMagnetic
          >
            {status === 'submitting' ? 'TRANSMITTING...' : 'SEND_MESSAGE →'}
          </Button>
        </div>

        {/* Status Feedback */}
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.div
              key="success"
              variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}
              initial={shouldReduceMotion ? undefined : 'hidden'}
              animate={shouldReduceMotion ? undefined : 'visible'}
              exit={shouldReduceMotion ? undefined : 'hidden'}
              className="p-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface-l2)] border border-[var(--border-default)] text-center"
              role="status"
              aria-live="polite"
            >
              <Small className="font-mono text-[var(--text-primary)]">
                ✓ MESSAGE_TRANSMITTED — Response within 24-48 hours.
              </Small>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div
              key="error"
              variants={shouldReduceMotion ? undefined : FADE_UP_VARIANT}
              initial={shouldReduceMotion ? undefined : 'hidden'}
              animate={shouldReduceMotion ? undefined : 'visible'}
              exit={shouldReduceMotion ? undefined : 'hidden'}
              className="p-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface-l1)] border border-red-500/30 text-center"
              role="alert"
              aria-live="assertive"
            >
              <Small className="font-mono text-red-500">
                ✗ TRANSMISSION_FAILED — Please retry or email directly.
              </Small>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}

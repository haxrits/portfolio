/**
 * PROJECT ORION — CONTACT SECTION TYPES
 * Strict type contracts for contact form state management.
 */

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error';

'use client';

import { useState, useCallback } from 'react';
import type { ContactFormData, ContactFormErrors, ContactFormStatus } from '@/types/contact';

const INITIAL_FORM_DATA: ContactFormData = {
  name: '',
  email: '',
  message: '',
};

function validateField(field: keyof ContactFormData, value: string): string | undefined {
  switch (field) {
    case 'name':
      if (!value.trim()) return 'Name is required.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      return undefined;
    case 'email':
      if (!value.trim()) return 'Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Please enter a valid email address.';
      return undefined;
    case 'message':
      if (!value.trim()) return 'Message is required.';
      if (value.trim().length < 10) return 'Message must be at least 10 characters.';
      return undefined;
    default:
      return undefined;
  }
}

function validateAllFields(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const fields: (keyof ContactFormData)[] = ['name', 'email', 'message'];
  for (const field of fields) {
    const error = validateField(field, data[field]);
    if (error) {
      errors[field] = error;
    }
  }
  return errors;
}

export interface UseContactFormReturn {
  formData: ContactFormData;
  errors: ContactFormErrors;
  status: ContactFormStatus;
  handleChange: (field: keyof ContactFormData, value: string) => void;
  handleSubmit: () => void;
  resetForm: () => void;
  isValid: boolean;
}

export function useContactForm(): UseContactFormReturn {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>('idle');

  const handleChange = useCallback((field: keyof ContactFormData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear the error for this field on change
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const handleSubmit = useCallback((): void => {
    const validationErrors = validateAllFields(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    // Simulate async submission — ready for real API integration
    setTimeout(() => {
      setStatus('success');
      setFormData(INITIAL_FORM_DATA);
      setErrors({});
      // Reset status after 4 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 4000);
    }, 1200);
  }, [formData]);

  const resetForm = useCallback((): void => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setStatus('idle');
  }, []);

  const isValid = Object.keys(validateAllFields(formData)).length === 0;

  return {
    formData,
    errors,
    status,
    handleChange,
    handleSubmit,
    resetForm,
    isValid,
  };
}

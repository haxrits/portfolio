import React from 'react';
import { cn } from '@/lib/utils';

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  isRequired?: boolean;
}

export const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ children, className, isRequired = false, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'block text-[var(--font-size-small)] font-mono font-medium text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider',
          className
        )}
        {...props}
      >
        {children}
        {isRequired && <span className="text-[var(--text-primary)] ml-1">*</span>}
      </label>
    );
  }
);

FormLabel.displayName = 'FormLabel';

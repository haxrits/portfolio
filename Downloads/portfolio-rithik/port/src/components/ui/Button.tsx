import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-sans font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--border-focus)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--text-primary)] text-[var(--bg-base)] hover:opacity-90 rounded-[var(--radius-sm)] shadow-[var(--shadow-subtle)]',
        secondary:
          'bg-[var(--bg-surface-l2)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--bg-surface-l3)] hover:border-[var(--border-strong)] rounded-[var(--radius-sm)]',
        outline:
          'border border-[var(--border-default)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-surface-l1)] hover:border-[var(--border-strong)] rounded-[var(--radius-sm)]',
        ghost:
          'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-l1)] rounded-[var(--radius-sm)]',
      },
      size: {
        sm: 'h-8 px-3 text-[var(--font-size-small)] gap-1.5',
        md: 'h-10 px-4 text-sm gap-2',
        lg: 'h-12 px-6 text-base gap-2.5',
        icon: 'h-10 w-10 p-0 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isMagnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isMagnetic = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        data-magnetic={isMagnetic ? 'true' : undefined}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

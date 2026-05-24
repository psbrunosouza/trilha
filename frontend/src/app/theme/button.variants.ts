import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border-transparent bg-[var(--color-primary-bg)] text-[var(--color-primary-content)] hover:bg-[var(--color-accent-bg)] hover:text-[var(--color-accent-content)]',
        secondary:
          'border-[var(--color-border)] bg-[var(--color-secondary-bg)] text-[var(--color-secondary-content)] hover:bg-[var(--color-accent-bg)] hover:text-[var(--color-accent-content)]',
        ghost:
          'border-transparent bg-transparent text-[var(--color-base-content)] hover:bg-[var(--color-secondary-bg)]'
      },
      size: {
        sm: 'h-9 px-3',
        md: 'h-11 px-4',
        lg: 'h-12 px-6 text-base'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md'
    }
  }
);

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

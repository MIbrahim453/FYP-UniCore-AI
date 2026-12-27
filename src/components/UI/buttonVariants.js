import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-btn font-medium transition-colors duration-100 ease-out disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary hover:bg-primary/90',
        secondary: 'border border-line bg-surface text-ink hover:bg-surface-elevated',
        ghost: 'text-ink-muted hover:bg-surface-elevated hover:text-ink',
      },
      size: {
        xs: 'h-7 px-3 text-xs',
        sm: 'h-8 px-3 text-[13px]',
        md: 'h-9 px-4 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

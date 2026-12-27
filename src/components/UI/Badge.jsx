import { cn } from '../../utils/cn';

const TONES = {
  primary: 'bg-primary-container text-on-primary-container',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  danger: 'bg-danger-container text-on-danger-container',
  ai: 'bg-ai-container text-on-ai-container',
  neutral: 'border border-line bg-surface-elevated text-ink-muted',
};

const DOT_TONES = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  ai: 'bg-ai',
  neutral: 'bg-ink-muted',
};

/** Compact status / metric badge. Always pair tone with readable text. */
export default function Badge({ tone = 'neutral', dot = false, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2 py-0.5 text-xs font-semibold tabular',
        TONES[tone] ?? TONES.neutral,
        className,
      )}
    >
      {dot && <span className={cn('size-1.5 shrink-0 rounded-full', DOT_TONES[tone] ?? DOT_TONES.neutral)} aria-hidden="true" />}
      {children}
    </span>
  );
}

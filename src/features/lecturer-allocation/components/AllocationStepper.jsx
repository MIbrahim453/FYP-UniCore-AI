import { Check } from 'lucide-react';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { ALLOCATION_STEPS } from '../data/allocation.mock';

export default function AllocationStepper({ currentStep, onStepClick }) {
  return (
    <Card as="nav" aria-label="AI allocation workflow steps" className="p-3">
      <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {ALLOCATION_STEPS.map((step) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;
          const isClickable = isCompleted && typeof onStepClick === 'function';

          const content = (
            <>
              {isCompleted ? (
                <Check className="size-4 shrink-0 text-on-success-container" aria-hidden="true" />
              ) : (
                <span
                  className={cn(
                    'grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold tabular',
                    isActive ? 'bg-ai text-white' : 'bg-line/70 text-ink-muted',
                  )}
                >
                  {step.number}
                </span>
              )}
              <span className="truncate">{step.label}</span>
            </>
          );

          const baseClass = cn(
            'flex h-10 w-full items-center gap-2.5 rounded-btn border px-3 text-xs font-semibold transition-colors duration-100',
            isCompleted && 'border-success/25 bg-success-container text-on-success-container',
            isActive && 'border-ai bg-ai-container text-on-ai-container',
            !isCompleted && !isActive && 'border-line bg-surface-elevated text-ink-muted',
            isClickable && 'cursor-pointer hover:opacity-90',
          );

          return (
            <li key={step.number}>
              {isClickable ? (
                <button type="button" onClick={() => onStepClick(step.number)} className={baseClass}>
                  {content}
                </button>
              ) : (
                <div aria-current={isActive ? 'step' : undefined} className={baseClass}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

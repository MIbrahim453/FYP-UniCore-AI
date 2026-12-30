import { cn } from '../../utils/cn';

/** Explains what is missing and offers one clear next action. */
export default function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div className={cn('flex flex-col items-center px-6 py-14 text-center', className)}>
      {Icon && (
        <span className="grid size-12 place-items-center rounded-lg bg-primary-container text-on-primary-container">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      )}
      <h2 className="mt-4 text-lg font-semibold text-ink">{title}</h2>
      {description && <p className="mt-1.5 max-w-md text-sm leading-6 text-ink-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

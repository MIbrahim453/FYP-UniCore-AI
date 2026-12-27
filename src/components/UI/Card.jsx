import { cn } from '../../utils/cn';

/** Primary surface container: 1px border, hairline shadow, 12px radius. */
export function Card({ as: Component = 'section', className, children, ...props }) {
  return (
    <Component className={cn('rounded-xl border border-line bg-surface shadow-hairline', className)} {...props}>
      {children}
    </Component>
  );
}

/** Card title block with optional description and right-aligned action. */
export function CardHeader({ title, titleId, description, action, className }) {
  return (
    <div className={cn('flex items-start justify-between gap-3', className)}>
      <div className="min-w-0">
        <h2 id={titleId} className="text-base font-semibold leading-6 text-ink">
          {title}
        </h2>
        {description && <p className="mt-0.5 text-[13px] leading-5 text-ink-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

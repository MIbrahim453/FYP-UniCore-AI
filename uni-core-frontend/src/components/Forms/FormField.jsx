import { useId } from 'react';
import { ChevronDown } from 'lucide-react';

const controlClass =
  'block w-full rounded-btn border bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors duration-100 ease-out focus:outline-none focus:ring-2 focus:ring-primary/30';

export default function FormField({ label, error, as = 'input', children, registration, required, className = '', ...props }) {
  const id = useId();
  const errorId = `${id}-error`;
  const border = error ? 'border-danger focus:border-danger' : 'border-line focus:border-primary';
  const shared = {
    id,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? errorId : undefined,
    'aria-required': required ? 'true' : undefined,
    ...registration,
    ...props,
    className: `${controlClass} ${border} ${className}`,
  };

  let control;
  if (as === 'textarea') {
    control = <textarea rows={5} {...shared} />;
  } else if (as === 'select') {
    control = (
      <div className="relative">
        <select {...shared} className={`${shared.className} cursor-pointer appearance-none pr-9`}>
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
      </div>
    );
  } else {
    control = <input {...shared} />;
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {control}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

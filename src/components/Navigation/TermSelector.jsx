import { useId } from 'react';
import { ChevronDown } from 'lucide-react';

/** Academic term selector shown in the application header. */
export default function TermSelector({ terms, value, onChange, className = '' }) {
  const id = useId();
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        Academic term
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full cursor-pointer appearance-none rounded-btn border border-line bg-surface pl-3 pr-9 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
      >
        {terms.map((term) => (
          <option key={term.id} value={term.id} className="bg-surface text-ink">
            {term.label} ({term.status})
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
        aria-hidden="true"
      />
    </div>
  );
}

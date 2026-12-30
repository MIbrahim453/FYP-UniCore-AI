import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Compact toolbar filter dropdown used across directory tables.
 */
export default function FilterSelect({ label, value, onChange, options, placeholder, className }) {
  const id = useId();
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          'h-9 w-full cursor-pointer appearance-none rounded-btn border border-line bg-surface pl-3 pr-9 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 sm:w-auto sm:min-w-[140px]',
          className,
        )}
      >
        <option value="all" className="bg-surface text-ink">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="bg-surface text-ink">
            {option}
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

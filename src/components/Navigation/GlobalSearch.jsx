import { useId, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import useDismiss from '../../hooks/useDismiss';

/**
 * Header search. Record-level search is not connected to the backend yet, so
 * results are limited to the modules available to the signed-in user.
 */
export default function GlobalSearch({ items, placeholder = 'Search faculties, users...', className = '' }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const listId = useId();

  const close = () => setOpen(false);
  useDismiss(containerRef, open, close);

  const normalized = query.trim().toLowerCase();
  const results = normalized ? items.filter((item) => item.label.toLowerCase().includes(normalized)).slice(0, 6) : [];
  const showPanel = open && normalized.length > 0;

  const goTo = (path) => {
    setQuery('');
    setOpen(false);
    navigate(path);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (results[0]) goTo(results[0].path);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form role="search" onSubmit={handleSubmit}>
        <label htmlFor={`${listId}-input`} className="sr-only">
          Search UniCore
        </label>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <input
          id={`${listId}-input`}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          autoComplete="off"
          aria-controls={showPanel ? listId : undefined}
          aria-expanded={showPanel}
          className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
        />
      </form>

      {showPanel && (
        <div
          id={listId}
          className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-lg border border-line bg-surface shadow-pop"
        >
          <p className="border-b border-line px-3 py-2 text-xs font-semibold text-ink-muted">Modules</p>
          {results.length > 0 ? (
            <ul className="py-1">
              {results.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      onClick={() => {
                        setQuery('');
                        close();
                      }}
                      className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-ink transition-colors duration-100 hover:bg-surface-elevated"
                    >
                      <Icon className="size-4 text-ink-muted" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-3 py-3 text-[13px] text-ink-muted">No modules match “{query.trim()}”.</p>
          )}
          <p className="border-t border-line bg-surface-elevated px-3 py-2 text-[11px] text-ink-muted">
            Record search for faculties and users is not connected yet.
          </p>
        </div>
      )}
    </div>
  );
}

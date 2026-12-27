import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Breadcrumb trail. Items: { label, to? }. The last item is the current page. */
export default function Breadcrumbs({ items, className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex min-w-0 items-center gap-2 text-[13px] leading-4">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              <li className="min-w-0">
                {isLast && (
                  <span aria-current="page" className="font-medium text-ink">
                    {item.label}
                  </span>
                )}
                {!isLast && item.to && (
                  <Link to={item.to} className="text-ink-muted transition-colors duration-100 hover:text-ink">
                    {item.label}
                  </Link>
                )}
                {!isLast && !item.to && <span className="text-ink-muted">{item.label}</span>}
              </li>
              {!isLast && (
                <li aria-hidden="true" className="shrink-0 text-ink-muted">
                  <ChevronRight className="size-3.5" />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

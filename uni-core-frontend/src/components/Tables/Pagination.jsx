import { cn } from '../../utils/cn';

/**
 * Reusable table pagination bar with item range summary and page controls.
 */
export default function Pagination({
  page,
  pageSize,
  totalItems,
  itemLabel = 'items',
  maxVisiblePages = 3,
  onPageChange,
  className,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, totalItems);

  const windowSize = Math.min(totalPages, maxVisiblePages);
  const half = Math.floor(windowSize / 2);
  const startPage = Math.max(1, Math.min(safePage - half, totalPages - windowSize + 1));
  const pages = Array.from({ length: windowSize }, (_, index) => startPage + index);

  return (
    <div
      className={cn(
        'flex flex-col gap-3 border-t border-line px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <p className="text-[13px] text-ink-muted tabular">
        {totalItems === 0 ? `Showing 0 ${itemLabel}` : `Showing ${start}–${end} of ${totalItems} ${itemLabel}`}
      </p>

      <nav aria-label="Pagination" className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(safePage - 1)}
          disabled={safePage <= 1}
          className="h-8 rounded-btn border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:text-ink-muted disabled:opacity-50"
        >
          Previous
        </button>

        {pages.map((pageNumber) => {
          const isCurrent = pageNumber === safePage;
          return (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              aria-current={isCurrent ? 'page' : undefined}
              aria-label={`Page ${pageNumber}`}
              className={cn(
                'grid h-8 min-w-8 place-items-center rounded-btn px-2 text-xs font-semibold tabular transition-colors duration-100',
                isCurrent
                  ? 'bg-primary text-on-primary'
                  : 'border border-line bg-surface text-ink hover:bg-surface-elevated',
              )}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(safePage + 1)}
          disabled={safePage >= totalPages}
          className="h-8 rounded-btn border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:text-ink-muted disabled:opacity-50"
        >
          Next
        </button>
      </nav>
    </div>
  );
}

import { useId, useMemo, useState } from 'react';
import { FileText, Search, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { AUDIT_MODULES, MOCK_AUDIT_LOGS } from '../data/auditLogs.mock';

// The audit logs API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;

export default function AuditLogsPage() {
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-10');
  const [selectedId, setSelectedId] = useState(MOCK_AUDIT_LOGS[0].id);

  const searchId = useId();
  const startId = useId();
  const endId = useId();

  const filteredLogs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_AUDIT_LOGS.filter((entry) => {
      if (moduleFilter !== 'all' && entry.module !== moduleFilter) return false;
      if (startDate && entry.dateIso < startDate) return false;
      if (endDate && entry.dateIso > endDate) return false;
      if (!query) return true;
      return (
        entry.id.toLowerCase().includes(query) ||
        entry.user.toLowerCase().includes(query) ||
        entry.action.toLowerCase().includes(query) ||
        entry.module.toLowerCase().includes(query) ||
        entry.scope.toLowerCase().includes(query)
      );
    });
  }, [search, moduleFilter, startDate, endDate]);

  const activeEntry =
    filteredLogs.find((entry) => entry.id === selectedId) ?? filteredLogs[0] ?? null;

  const clearFilters = () => {
    setSearch('');
    setModuleFilter('all');
    setStartDate('2026-12-01');
    setEndDate('2026-12-10');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Audit Logs</h1>
        <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
          Immutable institutional activity trail with module filters, date ranges, and before/after state inspection.
          {IS_SAMPLE_DATA && (
            <Badge tone="neutral" className="font-medium">
              Sample data
            </Badge>
          )}
        </p>
      </div>

      {/* Filter toolbar */}
      <Card
        as="div"
        className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]"
      >
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            Search audit logs
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search user, action, or scope..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <FilterSelect
          label="Filter by module"
          value={moduleFilter}
          onChange={setModuleFilter}
          options={AUDIT_MODULES}
          placeholder="All Modules"
          className="w-full sm:w-full"
        />

        <div>
          <label htmlFor={startId} className="sr-only">
            Start date
          </label>
          <input
            id={startId}
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink tabular transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div>
          <label htmlFor={endId} className="sr-only">
            End date
          </label>
          <input
            id={endId}
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink tabular transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>
      </Card>

      {/* Master-Detail Split */}
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        {/* Left: Audit Log Table */}
        <Card className="overflow-hidden" aria-label="Audit log entries">
          {filteredLogs.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No audit events match these filters"
              description="Adjust your search term, module filter, or date range to inspect recorded institutional activity."
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      User
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Action
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Module
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Scope
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {filteredLogs.map((entry) => {
                    const isSelected = activeEntry?.id === entry.id;
                    return (
                      <tr
                        key={entry.id}
                        onClick={() => setSelectedId(entry.id)}
                        className={cn(
                          'cursor-pointer transition-colors duration-100',
                          isSelected ? 'bg-primary-container/25' : 'hover:bg-surface-elevated/60',
                        )}
                      >
                        <td className="px-5 py-4 font-semibold text-ink">{entry.user}</td>
                        <td className="px-4 py-4">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedId(entry.id);
                            }}
                            aria-pressed={isSelected}
                            className={cn(
                              'text-left transition-colors duration-100 hover:underline',
                              isSelected ? 'font-semibold text-primary' : 'font-medium text-ink',
                            )}
                          >
                            {entry.action}
                          </button>
                        </td>
                        <td className="px-4 py-4 text-ink-muted">{entry.module}</td>
                        <td className="px-4 py-4 text-ink-muted">{entry.scope}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-ink-muted tabular">{entry.timestamp}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Right: Activity Details Inspector */}
        <Card className="p-6 xl:sticky xl:top-[92px]" aria-labelledby="activity-details-title">
          {!activeEntry ? (
            <EmptyState
              icon={FileText}
              title="No event selected"
              description="Select an audit log entry to inspect its metadata and before/after state."
              className="py-10"
            />
          ) : (
            <>
              <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-primary tabular">{activeEntry.id}</p>
                  <h2 id="activity-details-title" className="mt-0.5 text-base font-semibold text-ink">
                    Activity Details
                  </h2>
                </div>
                {activeEntry.verified && <Badge tone="primary">Verified</Badge>}
              </div>

              <dl className="mt-4 space-y-2.5 border-b border-line pb-4 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Actor</dt>
                  <dd className="text-right font-semibold text-ink">{activeEntry.actorFull}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Action</dt>
                  <dd className="text-right font-semibold text-ink">{activeEntry.action}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Scope</dt>
                  <dd className="text-right font-semibold text-ink">{activeEntry.scope}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Timestamp</dt>
                  <dd className="text-right font-medium text-ink-muted tabular">{activeEntry.timestamp}</dd>
                </div>
              </dl>

              <div className="mt-4 space-y-3">
                <h3 className="text-xs font-semibold text-ink">Before / After Change</h3>

                <div className="rounded-lg border border-danger/30 bg-danger-container p-3.5 text-xs leading-5 text-on-danger-container">
                  <p className="font-semibold">Before</p>
                  <p className="mt-1 font-mono text-[12px] break-words">{activeEntry.before}</p>
                </div>

                <div className="rounded-lg border border-success/30 bg-success-container p-3.5 text-xs leading-5 text-on-success-container">
                  <p className="font-semibold">After</p>
                  <p className="mt-1 font-mono text-[12px] break-words">{activeEntry.after}</p>
                </div>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}

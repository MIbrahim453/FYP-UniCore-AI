import { useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, Eye, Pencil, Plus, Search, SearchX } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Modal from '../../../components/Modals/Modal';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { MOCK_ACADEMIC_SESSIONS, SESSION_STATUSES } from '../data/academicSessions.mock';

// The academic sessions API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;

const ICON_ACTION_CLASS =
  'grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink';

export default function AcademicSessionsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [promotingSession, setPromotingSession] = useState(null);

  const searchId = useId();
  const currentSession = MOCK_ACADEMIC_SESSIONS.find((item) => item.isCurrent) ?? MOCK_ACADEMIC_SESSIONS[0];

  const filteredSessions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_ACADEMIC_SESSIONS.filter((session) => {
      if (statusFilter !== 'all' && session.status !== statusFilter) return false;
      if (!query) return true;
      return (
        session.name.toLowerCase().includes(query) ||
        session.startDate.toLowerCase().includes(query) ||
        session.endDate.toLowerCase().includes(query)
      );
    });
  }, [search, statusFilter]);

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
  };

  const confirmSetCurrent = () => {
    if (!promotingSession) return;
    toast.info(`Set Current requested: ${promotingSession.name}`, {
      description: 'Academic sessions API is not connected yet. The active university session was not changed.',
    });
    setPromotingSession(null);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Academic Sessions</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Configure academic years, semester calendars, and set the active university session.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button onClick={() => navigate('/admin/academic-sessions/new')} className="self-start sm:self-auto">
          <Plus className="size-4" aria-hidden="true" />
          Create Session
        </Button>
      </div>

      {/* Current Session Highlight Banner */}
      {currentSession && (
        <Card
          as="section"
          aria-label="Current academic session"
          className="flex flex-col gap-4 border-primary/40 p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary-container text-primary">
              <CalendarDays className="size-5" aria-hidden="true" />
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-base font-semibold text-ink">{currentSession.name}</h2>
                <Badge tone="success">Current Session</Badge>
              </div>
              <p className="mt-0.5 text-[13px] text-ink-muted tabular">
                {currentSession.startDate} – {currentSession.endDate} · {currentSession.semestersCount} Semesters
                Configured
                {currentSession.activeSemesterNote ? ` (${currentSession.activeSemesterNote})` : ''}
              </p>
            </div>
          </div>

          <Link
            to={`/admin/academic-sessions/${currentSession.id}`}
            className={cn(
              buttonVariants({ variant: 'secondary' }),
              'self-start text-primary hover:text-primary sm:self-auto',
            )}
          >
            View Calendar
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Card>
      )}

      {/* Search & Filter Toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[340px]">
          <label htmlFor={searchId} className="sr-only">
            Search academic sessions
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
            placeholder="Search academic session..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <FilterSelect
          label="Filter by status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={SESSION_STATUSES}
          placeholder="All Statuses"
        />
      </Card>

      {/* Academic Sessions Table */}
      <Card className="overflow-hidden" aria-label="Academic sessions directory">
        {filteredSessions.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No academic sessions match these filters"
            description="Adjust your search query or clear the status filter to view all configured sessions."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Session Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Start Date
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    End Date
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Semesters
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line">
                {filteredSessions.map((session) => (
                  <tr key={session.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/admin/academic-sessions/${session.id}`}
                          className="text-left text-sm font-medium text-primary hover:underline"
                        >
                          {session.name}
                        </Link>
                        {session.isCurrent && <Badge tone="primary">Current</Badge>}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[13px] text-ink-muted tabular">{session.startDate}</td>
                    <td className="px-4 py-4 text-[13px] text-ink-muted tabular">{session.endDate}</td>
                    <td className="px-4 py-4 text-right text-[13px] font-medium text-ink tabular">
                      {session.semestersCount}
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={session.statusTone}>{session.status}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        {session.canSetCurrent && (
                          <Button
                            size="xs"
                            variant="secondary"
                            onClick={() => setPromotingSession(session)}
                            className="text-primary hover:text-primary"
                          >
                            Set Current
                          </Button>
                        )}
                        {session.viewable && (
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/academic-sessions/${session.id}`)}
                            aria-label={`View ${session.name}`}
                            title="View session"
                            className={ICON_ACTION_CLASS}
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </button>
                        )}
                        {session.editable && (
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/academic-sessions/${session.id}/edit`)}
                            aria-label={`Edit ${session.name}`}
                            title="Edit session"
                            className={ICON_ACTION_CLASS}
                          >
                            <Pencil className="size-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Set Current Session confirmation modal */}
      <Modal
        open={Boolean(promotingSession)}
        onClose={() => setPromotingSession(null)}
        title="Change active academic session?"
        description="Switching the current academic session updates the default term across university dashboards, course offerings, and enrollment workflows."
      >
        {promotingSession && (
          <div className="space-y-5">
            <dl className="space-y-2 rounded-lg border border-line bg-surface-elevated p-4 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Current Active Session</dt>
                <dd className="font-semibold text-ink">{currentSession?.name ?? 'None'}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">New Active Session</dt>
                <dd className="font-semibold text-primary">{promotingSession.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">Date Range</dt>
                <dd className="font-semibold text-ink tabular">
                  {promotingSession.startDate} – {promotingSession.endDate}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-4">
              <Button variant="secondary" onClick={() => setPromotingSession(null)}>
                Cancel
              </Button>
              <Button onClick={confirmSetCurrent}>Set as Current Session</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

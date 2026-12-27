import { useId, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronDown, Info, Layers, Search } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { DEPARTMENT_LEADERSHIP_ROLES, MOCK_DEPARTMENTS } from '../data/departments.mock';

const CANDIDATE_STATUS_TONES = {
  Eligible: 'success',
  'Current Chair': 'primary',
};

const HISTORY_STATUS_TONES = {
  Active: 'success',
  Completed: 'neutral',
};

function getDefaultCandidates(department) {
  if (department.leadershipCandidates?.length) return department.leadershipCandidates;
  if (!department.chairperson) return [];
  return [
    {
      id: `chair-${department.id}`,
      name: department.chairperson,
      rank: 'Professor',
      email: department.chairpersonEmail ?? `${department.code.toLowerCase()}@northbridge.edu`,
      status: 'Current Chair',
    },
  ];
}

function LeadershipAssignmentWorkspace({ department }) {
  const navigate = useNavigate();
  const candidates = getDefaultCandidates(department);
  const history = department.leadershipHistory ?? [];

  const [role, setRole] = useState(DEPARTMENT_LEADERSHIP_ROLES[0]);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(() => candidates[0]?.id ?? '');
  const [effectiveDate, setEffectiveDate] = useState('2027-01-01');
  const [notifyLeadership, setNotifyLeadership] = useState(true);
  const [notice, setNotice] = useState('');

  const roleSelectId = useId();
  const searchInputId = useId();
  const dateInputId = useId();

  const filteredCandidates = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return candidates;
    return candidates.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.rank.toLowerCase().includes(query),
    );
  }, [candidates, search]);

  const selectedCandidate = candidates.find((user) => user.id === selectedId) ?? null;

  const handleConfirm = (event) => {
    event.preventDefault();
    if (!selectedCandidate || !effectiveDate) return;
    const message =
      'Department leadership API is not connected yet. No leadership assignment or email notification was processed.';
    setNotice(message);
    toast.info(`Validated assignment: ${selectedCandidate.name}`, { description: message });
  };

  return (
    <div className="space-y-5">
      {/* Row 1: Search Eligible Users + Assignment Confirmation */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        {/* Left: Search Eligible Users */}
        <Card className="p-6" aria-labelledby="eligible-users-title">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="eligible-users-title" className="text-base font-semibold text-ink">
              Search Eligible Users
            </h2>

            <div className="relative">
              <label htmlFor={roleSelectId} className="sr-only">
                Leadership role
              </label>
              <select
                id={roleSelectId}
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="h-8 cursor-pointer appearance-none rounded-btn border border-line bg-surface pl-3 pr-8 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
              >
                {DEPARTMENT_LEADERSHIP_ROLES.map((item) => (
                  <option key={item} value={item} className="bg-surface text-ink">
                    Role: {item}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="relative mt-4">
            <label htmlFor={searchInputId} className="sr-only">
              Search eligible users
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id={searchInputId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, institutional email, or rank..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>

          {filteredCandidates.length === 0 ? (
            <p className="mt-4 rounded-lg border border-line bg-surface-elevated px-4 py-8 text-center text-[13px] text-ink-muted">
              No eligible users match your search.
            </p>
          ) : (
            <fieldset className="mt-4 space-y-2.5">
              <legend className="sr-only">Select leadership assignee</legend>
              {filteredCandidates.map((user) => {
                const isSelected = user.id === selectedId;
                return (
                  <label
                    key={user.id}
                    className={cn(
                      'flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3.5 transition-colors duration-100',
                      isSelected
                        ? 'border-primary bg-primary-container/30'
                        : 'border-line bg-surface hover:bg-surface-elevated/60',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <input
                        type="radio"
                        name="leadership-assignee"
                        value={user.id}
                        checked={isSelected}
                        onChange={() => {
                          setSelectedId(user.id);
                          setNotice('');
                        }}
                        className="size-4 shrink-0 accent-brand"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-ink">{user.name}</span>
                        <span className="block truncate text-xs text-ink-muted">
                          {user.rank} · {user.email}
                        </span>
                      </span>
                    </span>

                    <Badge tone={CANDIDATE_STATUS_TONES[user.status] ?? 'neutral'}>{user.status}</Badge>
                  </label>
                );
              })}
            </fieldset>
          )}
        </Card>

        {/* Right: Assignment Confirmation */}
        <Card className="flex flex-col justify-between p-6" aria-labelledby="assignment-confirmation-title">
          <form onSubmit={handleConfirm} className="flex h-full flex-col justify-between">
            <div>
              <h2
                id="assignment-confirmation-title"
                className="border-b border-line pb-3 text-base font-semibold text-ink"
              >
                Assignment Confirmation
              </h2>

              <dl className="mt-4 space-y-2.5 rounded-lg border border-line bg-surface-elevated p-4 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink-muted">Current Chairperson</dt>
                  <dd className="text-right font-semibold text-ink">{department.chairperson ?? 'Unassigned'}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink-muted">Selected Assignee</dt>
                  <dd className="text-right font-semibold text-primary">
                    {selectedCandidate ? selectedCandidate.name : 'None selected'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink-muted">Assigned Role</dt>
                  <dd className="text-right font-semibold text-ink">{role}</dd>
                </div>
              </dl>

              <div className="mt-4">
                <label htmlFor={dateInputId} className="mb-1.5 block text-xs font-semibold text-ink">
                  Effective Date
                </label>
                <input
                  id={dateInputId}
                  type="date"
                  required
                  value={effectiveDate}
                  onChange={(event) => setEffectiveDate(event.target.value)}
                  className="block w-full rounded-btn border border-line bg-surface-elevated px-3 py-2 text-sm text-ink tabular transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>

              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-ink-muted">
                <input
                  type="checkbox"
                  checked={notifyLeadership}
                  onChange={(event) => setNotifyLeadership(event.target.checked)}
                  className="mt-0.5 size-4 shrink-0 rounded-sm border-line accent-brand"
                />
                <span>Notify incoming &amp; outgoing leadership via institutional email</span>
              </label>

              {notice && (
                <p
                  role="status"
                  className="mt-4 flex gap-2 rounded-btn bg-warning-container px-3 py-2.5 text-xs leading-5 text-on-warning-container"
                >
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {notice}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-4">
              <Button variant="secondary" onClick={() => navigate(`/admin/departments/${department.id}`)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!selectedCandidate || !effectiveDate}>
                <Check className="size-4" aria-hidden="true" />
                Confirm Assignment
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Row 2: Assignment History */}
      <Card className="overflow-hidden" aria-labelledby="assignment-history-title">
        <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 id="assignment-history-title" className="text-base font-semibold text-ink">
            Assignment History
          </h2>
          <span className="text-xs font-medium text-ink-muted">Audit Trail</span>
        </div>

        {history.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            No historical leadership assignments recorded for this department yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Leader Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Role
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Term Period
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Assigned By
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {history.map((entry) => (
                  <tr key={entry.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-medium text-ink">{entry.leaderName}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{entry.role}</td>
                    <td className="px-4 py-3.5 text-ink-muted tabular">{entry.termPeriod}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{entry.assignedBy}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={HISTORY_STATUS_TONES[entry.status] ?? 'neutral'}>{entry.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

export default function DepartmentLeadershipPage() {
  const { departmentId } = useParams();
  const department = MOCK_DEPARTMENTS.find((item) => item.id === departmentId);

  if (!department) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={Layers}
            title="Department not found"
            description="The requested department record could not be found in this preview dataset."
            action={
              <Link to="/admin/departments" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Department Management
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const displayName = department.fullName ?? `Department of ${department.name}`;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Department Leadership</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            {displayName} ({department.code}) · {department.faculty}
          </p>
        </div>

        <Link
          to={`/admin/departments/${department.id}`}
          className={cn(buttonVariants({ variant: 'secondary' }), 'self-start sm:self-auto')}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Department
        </Link>
      </div>

      <LeadershipAssignmentWorkspace key={department.id} department={department} />
    </div>
  );
}

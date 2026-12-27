import { useId, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Search, SearchX, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  FACULTY_RANKS,
  FACULTY_SHIFTS,
  MOCK_DEPARTMENT_FACULTY,
  WORKLOAD_STATUS_TONES,
} from '../data/departmentFaculty.mock';

// The department faculty roster API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;

const ICON_ACTION_CLASS =
  'grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink';

export default function DepartmentFacultyPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [rankFilter, setRankFilter] = useState('all');
  const [shiftFilter, setShiftFilter] = useState('all');

  const searchId = useId();

  const filteredFaculty = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_DEPARTMENT_FACULTY.filter((member) => {
      if (rankFilter !== 'all' && member.rank !== rankFilter) return false;
      if (shiftFilter !== 'all' && member.shift !== shiftFilter) return false;
      if (!query) return true;
      return (
        member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.specialization.toLowerCase().includes(query) ||
        member.rank.toLowerCase().includes(query)
      );
    });
  }, [search, rankFilter, shiftFilter]);

  const clearFilters = () => {
    setSearch('');
    setRankFilter('all');
    setShiftFilter('all');
  };

  const notifyUnavailable = (actionLabel, subject) => {
    toast.info(subject ? `${actionLabel}: ${subject}` : actionLabel, {
      description: 'This faculty member workflow screen has not been implemented yet.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Department Faculty</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            48 faculty members assigned to Computer Science (DEPT-CS).
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button onClick={() => navigate('/chair/faculty/new')} className="self-start sm:self-auto">
          <UserPlus className="size-4" aria-hidden="true" />
          Add Faculty
        </Button>
      </div>

      {/* Search & Filter Toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search faculty members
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
            placeholder="Search name, specialization, or email..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center">
          <FilterSelect
            label="Filter by rank"
            value={rankFilter}
            onChange={setRankFilter}
            options={FACULTY_RANKS}
            placeholder="All Ranks"
          />
          <FilterSelect
            label="Filter by shift preference"
            value={shiftFilter}
            onChange={setShiftFilter}
            options={FACULTY_SHIFTS}
            placeholder="All Shifts"
            className="sm:min-w-[120px]"
          />
        </div>
      </Card>

      {/* Faculty Directory Table */}
      <Card className="overflow-hidden" aria-label="Department faculty directory">
        {filteredFaculty.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No faculty members match these filters"
            description="Adjust your search query or clear the rank and shift filters to view all faculty members."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Faculty Member
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Rank &amp; Specialization
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Capacity / Load
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Shift Pref.
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredFaculty.map((member) => (
                  <tr key={member.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => notifyUnavailable('View Faculty Profile', member.name)}
                        className="text-left text-sm font-medium text-primary hover:underline"
                      >
                        {member.name}
                      </button>
                      <p className="mt-0.5 text-xs text-ink-muted">{member.email}</p>
                    </td>
                    <td className="px-4 py-4 text-ink">
                      {member.rank} · {member.specialization}
                    </td>
                    <td className="px-4 py-4 font-medium text-ink tabular">
                      {member.currentLoad} / {member.maxLoad} Cr Hrs
                    </td>
                    <td className="px-4 py-4 text-ink-muted">{member.shift}</td>
                    <td className="px-4 py-4">
                      <Badge tone={WORKLOAD_STATUS_TONES[member.status] ?? 'neutral'}>{member.status}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => notifyUnavailable('View Faculty Profile', member.name)}
                          aria-label={`View ${member.name}`}
                          title="View profile"
                          className={ICON_ACTION_CLASS}
                        >
                          <Eye className="size-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/chair/faculty/${member.id}/edit`)}
                          aria-label={`Edit ${member.name}`}
                          title="Edit faculty member"
                          className={ICON_ACTION_CLASS}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                        </button>
                      </div>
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

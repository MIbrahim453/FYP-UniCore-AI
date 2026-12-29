import { useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Pencil, Plus, Search, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  DEGREE_TYPES,
  MOCK_ACADEMIC_PROGRAMS,
  PROGRAM_STATUSES,
  PROGRAM_STATUS_TONES,
} from '../data/programs.mock';

// The academic programs API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;

const ICON_ACTION_CLASS =
  'grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink';

export default function AcademicProgramsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [degreeFilter, setDegreeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const searchId = useId();

  const filteredPrograms = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_ACADEMIC_PROGRAMS.filter((program) => {
      if (degreeFilter !== 'all' && program.degreeType !== degreeFilter) return false;
      if (statusFilter !== 'all' && program.status !== statusFilter) return false;
      if (!query) return true;
      return (
        program.name.toLowerCase().includes(query) ||
        program.code.toLowerCase().includes(query) ||
        program.degreeType.toLowerCase().includes(query)
      );
    });
  }, [search, degreeFilter, statusFilter]);

  const clearFilters = () => {
    setSearch('');
    setDegreeFilter('all');
    setStatusFilter('all');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Academic Programs</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            {MOCK_ACADEMIC_PROGRAMS.length} degree programs managed by Computer Science (DEPT-CS).
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button onClick={() => navigate('/chair/programs/new')} className="self-start sm:self-auto">
          <Plus className="size-4" aria-hidden="true" />
          Create Program
        </Button>
      </div>

      {/* Search & Filter Toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search academic programs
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
            placeholder="Search program name or code..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:items-center">
          <FilterSelect
            label="Filter by degree type"
            value={degreeFilter}
            onChange={setDegreeFilter}
            options={DEGREE_TYPES}
            placeholder="All Degree Types"
            className="sm:min-w-[160px]"
          />
          <FilterSelect
            label="Filter by status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={PROGRAM_STATUSES}
            placeholder="All Statuses"
          />
        </div>
      </Card>

      {/* Programs Table */}
      <Card className="overflow-hidden" aria-label="Academic programs directory">
        {filteredPrograms.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No programs match these filters"
            description="Adjust your search query or clear the degree type and status filters to view all programs."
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
                    Program Name &amp; Code
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Degree Type
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Duration
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Department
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
                {filteredPrograms.map((program) => (
                  <tr key={program.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4">
                      <Link
                        to={`/chair/programs/${program.id}`}
                        className="text-left text-sm font-medium text-primary hover:underline"
                      >
                        {program.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted tabular">
                        {program.code} · {program.credits} Cr Hrs
                      </p>
                    </td>
                    <td className="px-4 py-4 text-ink">{program.degreeType}</td>
                    <td className="px-4 py-4 text-ink tabular">{program.duration}</td>
                    <td className="px-4 py-4 text-ink">{program.department}</td>
                    <td className="px-4 py-4">
                      <Badge tone={PROGRAM_STATUS_TONES[program.status] ?? 'neutral'}>{program.status}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => navigate(`/chair/programs/${program.id}`)}
                          aria-label={`View ${program.name}`}
                          title="View program"
                          className={ICON_ACTION_CLASS}
                        >
                          <Eye className="size-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/chair/programs/${program.id}/edit`)}
                          aria-label={`Edit ${program.name}`}
                          title="Edit program"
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

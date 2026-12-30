import { useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChartColumn, Search, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  DEPARTMENT_STATUSES,
  DEPARTMENT_STATUS_TONES,
  MOCK_DEAN_ENGINEERING_DEPARTMENTS,
} from '../data/departments.mock';

// The faculty-scoped departments API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;
const numberFormat = new Intl.NumberFormat('en-US');

export default function DeanDepartmentsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const searchId = useId();

  const filteredDepartments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_DEAN_ENGINEERING_DEPARTMENTS.filter((dept) => {
      if (statusFilter !== 'all' && dept.status !== statusFilter) return false;
      if (!query) return true;
      return (
        dept.name.toLowerCase().includes(query) ||
        dept.chairperson.toLowerCase().includes(query)
      );
    });
  }, [search, statusFilter]);

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Engineering Departments</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            8 academic departments under the School of Engineering (FAC-ENG).
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button onClick={() => navigate('/dean/reports')} className="self-start sm:self-auto">
          <ChartColumn className="size-4" aria-hidden="true" />
          Compare Departments
        </Button>
      </div>

      {/* Search & filter toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search departments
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
            placeholder="Search department or Chairperson..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <FilterSelect
          label="Filter by status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={DEPARTMENT_STATUSES}
          placeholder="All Statuses"
        />
      </Card>

      {/* Departments table */}
      <Card className="overflow-hidden" aria-label="Engineering departments directory">
        {filteredDepartments.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No departments match these filters"
            description="Adjust your search query or clear the status filter to view all engineering departments."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Department Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Chairperson
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Faculty
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Students
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Programs
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredDepartments.map((dept) => (
                  <tr key={dept.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4">
                      <Link
                        to={`/dean/departments/${dept.id}`}
                        className="text-left text-sm font-medium text-primary hover:underline"
                      >
                        {dept.name}
                      </Link>
                    </td>
                    <td className="px-4 py-4 text-ink">{dept.chairperson}</td>
                    <td className="px-4 py-4 text-right font-medium text-ink tabular">
                      {numberFormat.format(dept.facultyCount)}
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-ink tabular">
                      {numberFormat.format(dept.studentsCount)}
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-ink tabular">
                      {numberFormat.format(dept.programsCount)}
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={DEPARTMENT_STATUS_TONES[dept.status] ?? 'neutral'}>{dept.status}</Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        size="xs"
                        variant="secondary"
                        onClick={() => navigate(`/dean/departments/${dept.id}`)}
                        aria-label={`View ${dept.name}`}
                        className="text-primary hover:text-primary"
                      >
                        View
                      </Button>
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

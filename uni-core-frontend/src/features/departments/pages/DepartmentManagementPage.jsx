import { useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Pencil, Plus, Search, SearchX, UserCheck } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Pagination from '../../../components/Tables/Pagination';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  DEPARTMENT_STATUSES,
  DEPARTMENT_STATUS_TONES,
  MOCK_DEPARTMENTS,
} from '../data/departments.mock';

// The departments API is not connected yet; directory rows use isolated mock data.
const IS_SAMPLE_DATA = true;
const PAGE_SIZE = 5;

const ICON_ACTION_CLASS =
  'grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink';

export default function DepartmentManagementPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [facultyFilter, setFacultyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const searchId = useId();

  const faculties = useMemo(() => {
    return Array.from(new Set(MOCK_DEPARTMENTS.map((item) => item.faculty)));
  }, []);

  const filteredDepartments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_DEPARTMENTS.filter((dept) => {
      if (facultyFilter !== 'all' && dept.faculty !== facultyFilter) return false;
      if (statusFilter !== 'all' && dept.status !== statusFilter) return false;
      if (!query) return true;
      return (
        dept.name.toLowerCase().includes(query) ||
        dept.code.toLowerCase().includes(query) ||
        dept.faculty.toLowerCase().includes(query) ||
        (dept.chairperson ?? 'unassigned').toLowerCase().includes(query)
      );
    });
  }, [search, facultyFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredDepartments.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleDepartments = filteredDepartments.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleFacultyChange = (value) => {
    setFacultyFilter(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch('');
    setFacultyFilter('all');
    setStatusFilter('all');
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Department Management</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Oversee academic departments, parent faculties, assigned chairpersons, and degree programs.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>
        <Button onClick={() => navigate('/admin/departments/new')} className="self-start sm:self-auto">
          <Plus className="size-4" aria-hidden="true" />
          Add Department
        </Button>
      </div>

      {/* Search & filter toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[380px]">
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
            onChange={handleSearchChange}
            placeholder="Search department name, code, or chairperson..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:items-center">
          <FilterSelect
            label="Filter by parent faculty"
            value={facultyFilter}
            onChange={handleFacultyChange}
            options={faculties}
            placeholder="All Faculties"
            className="sm:min-w-[190px]"
          />
          <FilterSelect
            label="Filter by status"
            value={statusFilter}
            onChange={handleStatusChange}
            options={DEPARTMENT_STATUSES}
            placeholder="All Statuses"
          />
        </div>
      </Card>

      {/* Departments data table */}
      <Card className="overflow-hidden" aria-label="Departments directory">
        {visibleDepartments.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No departments match these filters"
            description="Adjust your search query or clear the active faculty and status filters to view all departments."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Department Name
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Code
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Parent Faculty
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Assigned Chairperson
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      Programs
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
                  {visibleDepartments.map((dept) => (
                    <tr key={dept.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-5 py-4">
                        <Link
                          to={`/admin/departments/${dept.id}`}
                          className="text-left text-sm font-medium text-primary hover:underline"
                        >
                          {dept.name}
                        </Link>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-ink-muted tabular">{dept.code}</td>
                      <td className="px-4 py-4 text-[13px] text-ink">{dept.faculty}</td>
                      <td className="px-4 py-4 text-[13px]">
                        {dept.chairperson ? (
                          <span className="text-ink">{dept.chairperson}</span>
                        ) : (
                          <span className="text-ink-muted">Unassigned</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right text-[13px] font-medium text-ink tabular">
                        {dept.programsCount}
                      </td>
                      <td className="px-4 py-4">
                        <Badge tone={DEPARTMENT_STATUS_TONES[dept.status] ?? 'neutral'}>{dept.status}</Badge>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/departments/${dept.id}`)}
                            aria-label={`View ${dept.name}`}
                            title="View department"
                            className={ICON_ACTION_CLASS}
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/departments/${dept.id}/leadership`)}
                            aria-label={`Assign chairperson for ${dept.name}`}
                            title="Assign chairperson"
                            className={ICON_ACTION_CLASS}
                          >
                            <UserCheck className="size-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/departments/${dept.id}/edit`)}
                            aria-label={`Edit ${dept.name}`}
                            title="Edit department"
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

            <Pagination
              page={safePage}
              pageSize={PAGE_SIZE}
              totalItems={filteredDepartments.length}
              itemLabel="departments"
              onPageChange={setPage}
            />
          </>
        )}
      </Card>
    </div>
  );
}

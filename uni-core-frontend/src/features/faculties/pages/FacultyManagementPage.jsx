import { useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Pagination from '../../../components/Tables/Pagination';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  FACULTY_CAMPUSES,
  FACULTY_STATUSES,
  FACULTY_STATUS_TONES,
  MOCK_FACULTIES,
} from '../data/faculties.mock';

// The faculties API is not connected yet; directory rows use isolated mock data.
const IS_SAMPLE_DATA = true;
const PAGE_SIZE = 5;

export default function FacultyManagementPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [campusFilter, setCampusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const searchId = useId();

  const campuses = useMemo(() => {
    const unique = new Set([...FACULTY_CAMPUSES, ...MOCK_FACULTIES.map((item) => item.campus)]);
    return Array.from(unique);
  }, []);

  const filteredFaculties = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_FACULTIES.filter((faculty) => {
      if (statusFilter !== 'all' && faculty.status !== statusFilter) return false;
      if (campusFilter !== 'all' && faculty.campus !== campusFilter) return false;
      if (!query) return true;
      return (
        faculty.name.toLowerCase().includes(query) ||
        faculty.code.toLowerCase().includes(query) ||
        faculty.dean.toLowerCase().includes(query) ||
        faculty.campus.toLowerCase().includes(query)
      );
    });
  }, [search, statusFilter, campusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredFaculties.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleFaculties = filteredFaculties.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handleCampusChange = (value) => {
    setCampusFilter(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setCampusFilter('all');
    setPage(1);
  };

  const openCreatePage = () => navigate('/admin/faculties/new');
  const openViewPage = (faculty) => navigate(`/admin/faculties/${faculty.id}`);
  const openEditPage = (faculty) => navigate(`/admin/faculties/${faculty.id}/edit`);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Faculty Management</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Manage university faculties, schools, assigned Deans, and organizational units.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>
        <Button onClick={openCreatePage} className="self-start sm:self-auto">
          <Plus className="size-4" aria-hidden="true" />
          Add Faculty
        </Button>
      </div>

      {/* Search & filter toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search faculties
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
            placeholder="Search faculty name, code, or Dean..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center">
          <FilterSelect
            label="Filter by status"
            value={statusFilter}
            onChange={handleStatusChange}
            options={FACULTY_STATUSES}
            placeholder="All Statuses"
          />
          <FilterSelect
            label="Filter by campus"
            value={campusFilter}
            onChange={handleCampusChange}
            options={campuses}
            placeholder="All Campuses"
          />
        </div>
      </Card>

      {/* Faculties data table */}
      <Card className="overflow-hidden" aria-label="Faculties directory">
        {visibleFaculties.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No faculties match these filters"
            description="Adjust your search query or clear the active status and campus filters to view all faculties."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Faculty Name
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Code
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Dean
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Departments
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
                  {visibleFaculties.map((faculty) => (
                    <tr key={faculty.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-5 py-4">
                        <Link
                          to={`/admin/faculties/${faculty.id}`}
                          className="text-left text-sm font-medium text-primary hover:underline"
                        >
                          {faculty.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-muted tabular">
                          {faculty.campus} · Est. {faculty.establishedYear}
                        </p>
                      </td>
                      <td className="px-4 py-4 font-mono text-[13px] font-medium text-ink tabular">{faculty.code}</td>
                      <td className="px-4 py-4 text-[13px] text-ink">{faculty.dean}</td>
                      <td className="px-4 py-4 text-[13px] text-ink tabular">{faculty.departmentsCount}</td>
                      <td className="px-4 py-4">
                        <Badge tone={FACULTY_STATUS_TONES[faculty.status] ?? 'neutral'} dot>
                          {faculty.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="xs"
                            variant="secondary"
                            onClick={() => openViewPage(faculty)}
                            aria-label={`View ${faculty.name}`}
                          >
                            View
                          </Button>
                          <Button
                            size="xs"
                            variant="secondary"
                            onClick={() => openEditPage(faculty)}
                            aria-label={`Edit ${faculty.name}`}
                          >
                            Edit
                          </Button>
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
              totalItems={filteredFaculties.length}
              itemLabel="faculties"
              onPageChange={setPage}
            />
          </>
        )}
      </Card>
    </div>
  );
}

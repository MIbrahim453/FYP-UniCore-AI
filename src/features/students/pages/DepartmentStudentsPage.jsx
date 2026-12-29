import { useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Pencil, Search, SearchX, UserPlus } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Pagination from '../../../components/Tables/Pagination';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  CS_PROGRAMS,
  MOCK_DEPARTMENT_STUDENTS,
  STANDING_TONES,
  STUDENT_STANDINGS,
} from '../data/students.mock';

// The department students API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;
const PAGE_SIZE = 4;

const ICON_ACTION_CLASS =
  'grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink';

export default function DepartmentStudentsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [programFilter, setProgramFilter] = useState('all');
  const [standingFilter, setStandingFilter] = useState('all');
  const [page, setPage] = useState(1);

  const searchId = useId();

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_DEPARTMENT_STUDENTS.filter((student) => {
      if (programFilter !== 'all' && student.program !== programFilter) return false;
      if (standingFilter !== 'all' && student.standing !== standingFilter) return false;
      if (!query) return true;
      return (
        student.name.toLowerCase().includes(query) ||
        student.rollId.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.program.toLowerCase().includes(query)
      );
    });
  }, [search, programFilter, standingFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleStudents = filteredStudents.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const clearFilters = () => {
    setSearch('');
    setProgramFilter('all');
    setStandingFilter('all');
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Department Students</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            1,240 enrolled students across Computer Science (DEPT-CS) programs.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button onClick={() => navigate('/chair/students/new')} className="self-start sm:self-auto">
          <UserPlus className="size-4" aria-hidden="true" />
          Add Student
        </Button>
      </div>

      {/* Search & Filter Toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search students
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search name, roll ID, or email..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:items-center">
          <FilterSelect
            label="Filter by program"
            value={programFilter}
            onChange={(value) => {
              setProgramFilter(value);
              setPage(1);
            }}
            options={CS_PROGRAMS}
            placeholder="All CS Programs"
            className="sm:min-w-[165px]"
          />
          <FilterSelect
            label="Filter by academic standing"
            value={standingFilter}
            onChange={(value) => {
              setStandingFilter(value);
              setPage(1);
            }}
            options={STUDENT_STANDINGS}
            placeholder="All Standings"
          />
        </div>
      </Card>

      {/* Students Table */}
      <Card className="overflow-hidden" aria-label="Department students directory">
        {visibleStudents.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No students match these filters"
            description="Adjust your search query or clear the program and standing filters to view all students."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Student &amp; Roll ID
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Program
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Semester
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      CGPA
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Attendance
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Standing
                    </th>
                    <th scope="col" className="px-5 py-3 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {visibleStudents.map((student) => (
                    <tr key={student.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-5 py-4">
                        <Link
                          to={`/chair/students/${student.id}`}
                          className="text-left text-sm font-medium text-primary hover:underline"
                        >
                          {student.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-muted tabular">
                          {student.rollId} · {student.email}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-ink">{student.program}</td>
                      <td className="px-4 py-4 text-ink-muted tabular">{student.semester}</td>
                      <td className="px-4 py-4 font-semibold text-ink tabular">{student.cgpa}</td>
                      <td className="px-4 py-4 font-medium text-ink tabular">{student.attendance}</td>
                      <td className="px-4 py-4">
                        <Badge tone={STANDING_TONES[student.standing] ?? 'neutral'}>{student.standing}</Badge>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => navigate(`/chair/students/${student.id}`)}
                            aria-label={`View ${student.name}`}
                            title="View student profile"
                            className={ICON_ACTION_CLASS}
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate(`/chair/students/${student.id}/edit`)}
                            aria-label={`Edit ${student.name}`}
                            title="Edit student"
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
              totalItems={filteredStudents.length}
              itemLabel="DEPT-CS students"
              onPageChange={setPage}
            />
          </>
        )}
      </Card>
    </div>
  );
}

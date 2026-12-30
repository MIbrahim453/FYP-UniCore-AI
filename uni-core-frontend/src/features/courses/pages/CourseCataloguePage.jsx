import { useId, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Eye, Search, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  COURSE_CLASSES,
  COURSE_PROGRAMS,
  COURSE_STATUS_TONES,
  COURSE_TYPES,
  MOCK_COURSE_CATALOGUE,
} from '../data/courses.mock';

// The course catalogue API is not connected yet; rows use isolated mock data.
const IS_SAMPLE_DATA = true;

export default function CourseCataloguePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');
  const [programFilter, setProgramFilter] = useState('all');

  const searchId = useId();

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_COURSE_CATALOGUE.filter((course) => {
      if (typeFilter !== 'all' && course.type !== typeFilter) return false;
      if (classFilter !== 'all' && course.classification !== classFilter) return false;
      if (programFilter !== 'all' && course.program !== programFilter) return false;
      if (!query) return true;
      return (
        course.title.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.program.toLowerCase().includes(query) ||
        course.semester.toLowerCase().includes(query)
      );
    });
  }, [search, typeFilter, classFilter, programFilter]);

  const clearFilters = () => {
    setSearch('');
    setTypeFilter('all');
    setClassFilter('all');
    setProgramFilter('all');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Course Catalogue</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Active and scheduled courses offered by Computer Science (DEPT-CS).
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button
          onClick={() => navigate(`/chair/courses/${MOCK_COURSE_CATALOGUE[0].id}`)}
          className="self-start sm:self-auto"
        >
          <BookOpen className="size-4" aria-hidden="true" />
          Inspect CS-301
        </Button>
      </div>

      {/* Search & Filter Toolbar */}
      <Card as="div" className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-[380px]">
          <label htmlFor={searchId} className="sr-only">
            Search courses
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
            placeholder="Search course code or title..."
            className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:flex lg:items-center">
          <FilterSelect
            label="Filter by course type"
            value={typeFilter}
            onChange={setTypeFilter}
            options={COURSE_TYPES}
            placeholder="All Types"
            className="sm:min-w-[115px]"
          />
          <FilterSelect
            label="Filter by classification"
            value={classFilter}
            onChange={setClassFilter}
            options={COURSE_CLASSES}
            placeholder="Major & Minor"
            className="sm:min-w-[140px]"
          />
          <FilterSelect
            label="Filter by program"
            value={programFilter}
            onChange={setProgramFilter}
            options={COURSE_PROGRAMS}
            placeholder="All Programs"
            className="sm:min-w-[130px]"
          />
        </div>
      </Card>

      {/* Course Catalogue Table */}
      <Card className="overflow-hidden" aria-label="Department course catalogue">
        {filteredCourses.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No courses match these filters"
            description="Adjust your search query or clear the type, classification, and program filters to view all courses."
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
                    Course &amp; Code
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Credits
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Type &amp; Class
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Semester
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Program
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredCourses.map((course) => (
                  <tr key={course.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4">
                      <Link
                        to={`/chair/courses/${course.id}`}
                        className="text-left text-sm font-medium text-primary hover:underline"
                      >
                        {course.title}
                      </Link>
                      <p className="mt-0.5 font-mono text-xs text-ink-muted tabular">{course.code}</p>
                    </td>
                    <td className="px-4 py-4 font-medium text-ink tabular">{course.credits}</td>
                    <td className="px-4 py-4 text-ink">
                      {course.type} · {course.classification}
                    </td>
                    <td className="px-4 py-4 text-ink-muted tabular">{course.semester}</td>
                    <td className="px-4 py-4 font-medium text-ink tabular">{course.program}</td>
                    <td className="px-4 py-4">
                      <Badge tone={COURSE_STATUS_TONES[course.status] ?? 'neutral'}>{course.status}</Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => navigate(`/chair/courses/${course.id}`)}
                        aria-label={`Inspect ${course.code} ${course.title}`}
                        title="View course details"
                        className="inline-grid size-8 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink"
                      >
                        <Eye className="size-4" aria-hidden="true" />
                      </button>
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

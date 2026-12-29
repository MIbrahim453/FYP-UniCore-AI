import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, SearchX } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import AttendanceSubNav from '../components/AttendanceSubNav';
import { MOCK_ROSTER_STUDENTS, ROSTER_COURSES, ROSTER_SECTIONS } from '../data/attendance.mock';

const STATUS_OPTIONS = ['Present', 'Absent', 'Late'];

const INITIAL_STATUS_MAP = Object.fromEntries(
  MOCK_ROSTER_STUDENTS.map((student) => [student.id, student.initialStatus]),
);

const selectClass =
  'h-9 w-full appearance-none rounded-btn border border-line bg-surface-elevated pl-3 pr-8 text-[13px] font-medium text-ink transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';

export default function CourseAttendanceRosterPage() {
  const [selectedCourseId, setSelectedCourseId] = useState(ROSTER_COURSES[0].id);
  const [selectedSectionId, setSelectedSectionId] = useState(ROSTER_SECTIONS[0].id);
  const [classDate, setClassDate] = useState('2026-12-11');
  const [search, setSearch] = useState('');
  const [statuses, setStatuses] = useState(INITIAL_STATUS_MAP);

  const courseSelectId = useId();
  const sectionSelectId = useId();
  const dateInputId = useId();
  const searchInputId = useId();

  const selectedSection = ROSTER_SECTIONS.find((s) => s.id === selectedSectionId) ?? ROSTER_SECTIONS[0];

  const counts = useMemo(() => {
    const result = { Present: 0, Absent: 0, Late: 0 };
    for (const student of MOCK_ROSTER_STUDENTS) {
      const value = statuses[student.id] ?? 'Present';
      result[value] = (result[value] ?? 0) + 1;
    }
    return result;
  }, [statuses]);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return MOCK_ROSTER_STUDENTS;
    return MOCK_ROSTER_STUDENTS.filter(
      (student) =>
        student.rollNo.toLowerCase().includes(query) ||
        student.name.toLowerCase().includes(query),
    );
  }, [search]);

  const handleStatusChange = (studentId, nextStatus) => {
    setStatuses((prev) => ({ ...prev, [studentId]: nextStatus }));
  };

  const handleMarkAllPresent = () => {
    const allPresent = Object.fromEntries(MOCK_ROSTER_STUDENTS.map((s) => [s.id, 'Present']));
    setStatuses(allPresent);
    toast.success('All displayed roster records marked Present.');
  };

  const getSegmentStyle = (option, isSelected) => {
    if (!isSelected) {
      return 'bg-surface text-ink-muted hover:bg-surface-elevated hover:text-ink';
    }
    if (option === 'Present') {
      return 'bg-success-container text-on-success-container';
    }
    if (option === 'Absent') {
      return 'bg-danger text-white';
    }
    return 'bg-warning-container text-on-warning-container';
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Course Attendance Roster</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Select a course, semester section, and class date to record manual roll-call statuses.
          </p>
        </div>

        <Link
          to="/chair/attendance/submission"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-btn bg-primary px-4 text-[13px] font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
        >
          <span>Review &amp; Submit</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Sub-navigation */}
      <AttendanceSubNav active="course" />

      {/* Filter Bar Card */}
      <Card className="p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor={courseSelectId} className="mb-1.5 block text-xs font-semibold text-ink">
              Course
            </label>
            <div className="relative">
              <select
                id={courseSelectId}
                value={selectedCourseId}
                onChange={(event) => setSelectedCourseId(event.target.value)}
                className={selectClass}
              >
                {ROSTER_COURSES.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label htmlFor={sectionSelectId} className="mb-1.5 block text-xs font-semibold text-ink">
              Semester &amp; Section
            </label>
            <div className="relative">
              <select
                id={sectionSelectId}
                value={selectedSectionId}
                onChange={(event) => setSelectedSectionId(event.target.value)}
                className={selectClass}
              >
                {ROSTER_SECTIONS.map((section) => (
                  <option key={section.id} value={section.id}>
                    {section.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label htmlFor={dateInputId} className="mb-1.5 block text-xs font-semibold text-ink">
              Class Date
            </label>
            <input
              id={dateInputId}
              type="date"
              value={classDate}
              onChange={(event) => setClassDate(event.target.value)}
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] font-medium text-ink tabular transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>
        </div>
      </Card>

      {/* Summary & Controls Card */}
      <Card className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="success" className="tabular">
                Present: {counts.Present}
              </Badge>
              <Badge tone="danger" className="tabular">
                Absent: {counts.Absent}
              </Badge>
              <Badge tone="warning" className="tabular">
                Late: {counts.Late}
              </Badge>
            </div>
            <p className="mt-2 text-xs text-ink-muted">
              Showing {MOCK_ROSTER_STUDENTS.length} sample roster records of {selectedSection.enrolled} enrolled
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:items-end">
            <label htmlFor={searchInputId} className="sr-only">
              Search roll number or student name
            </label>
            <input
              id={searchInputId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search roll no. or name..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 sm:w-[220px]"
            />
            <Button variant="secondary" size="sm" onClick={handleMarkAllPresent} className="self-start sm:self-start">
              Mark All Present
            </Button>
          </div>
        </div>
      </Card>

      {/* Roster Table Card */}
      <Card className="overflow-hidden">
        {filteredStudents.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No students match your search"
            description="Try a different roll number or student name."
            action={
              <Button variant="secondary" onClick={() => setSearch('')}>
                Clear search
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Roll Number
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Student Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Current Term %
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Attendance Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredStudents.map((student) => {
                  const currentStatus = statuses[student.id] ?? 'Present';
                  const lowAttendance = student.termRate < 75;
                  return (
                    <tr key={student.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink tabular">
                        {student.rollNo}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-ink">{student.name}</td>
                      <td
                        className={cn(
                          'px-4 py-3.5 font-medium tabular',
                          lowAttendance ? 'font-semibold text-danger' : 'text-ink',
                        )}
                      >
                        {student.termRate}%
                      </td>
                      <td className="px-6 py-3.5">
                        <div
                          role="group"
                          aria-label={`Attendance status for ${student.name}`}
                          className="inline-flex overflow-hidden rounded-btn border border-line"
                        >
                          {STATUS_OPTIONS.map((option, index) => {
                            const isSelected = currentStatus === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => handleStatusChange(student.id, option)}
                                className={cn(
                                  'h-7 px-3 text-xs font-semibold transition-colors duration-100',
                                  index > 0 && 'border-l border-line',
                                  getSegmentStyle(option, isSelected),
                                )}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

import { useId, useMemo, useState } from 'react';
import { ChevronDown, Download, SearchX } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import AttendanceSubNav from '../components/AttendanceSubNav';
import { MOCK_ATTENDANCE_OVERVIEW, MOCK_STUDENT_ATTENDANCE_REPORTS } from '../data/attendance.mock';

const STANDING_OPTIONS = [
  { value: 'all', label: 'All Percentages' },
  { value: 'eligible', label: 'Eligible (≥75%)' },
  { value: 'shortfall', label: 'Shortfall (<75%)' },
];

export default function AttendanceReportsPage() {
  const [reportMode, setReportMode] = useState('student');
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('2026-09-01');
  const [toDate, setToDate] = useState('2026-12-11');
  const [standing, setStanding] = useState('all');

  const searchId = useId();
  const fromDateId = useId();
  const toDateId = useId();
  const standingId = useId();

  const filteredStudentRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_STUDENT_ATTENDANCE_REPORTS.filter((row) => {
      if (standing === 'eligible' && row.rate < 75) return false;
      if (standing === 'shortfall' && row.rate >= 75) return false;
      if (!query) return true;
      return (
        row.rollNo.toLowerCase().includes(query) ||
        row.studentName.toLowerCase().includes(query) ||
        row.course.toLowerCase().includes(query)
      );
    });
  }, [search, standing]);

  const filteredCourseRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_ATTENDANCE_OVERVIEW.courseAttendance.filter((row) => {
      const rate = parseFloat(row.avg);
      if (standing === 'eligible' && rate < 75) return false;
      if (standing === 'shortfall' && rate >= 75) return false;
      if (!query) return true;
      return row.course.toLowerCase().includes(query) || row.section.toLowerCase().includes(query);
    });
  }, [search, standing]);

  const handleDownload = () => {
    const header =
      reportMode === 'student'
        ? 'Roll No.,Student Name,Course,Attended / Held,Attendance %,Eligibility'
        : 'Course,Program & Section,Sessions Held,Avg. Attendance,Students <75%,Standing';

    const rows =
      reportMode === 'student'
        ? filteredStudentRows.map(
            (r) =>
              `"${r.rollNo}","${r.studentName}","${r.course}","${r.attended} / ${r.held}","${r.rate.toFixed(1)}%","${r.eligibility}"`,
          )
        : filteredCourseRows.map(
            (r) => `"${r.course}","${r.section}","${r.sessions}","${r.avg}","${r.below75}","${r.standing}"`,
          );

    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance-${reportMode}-report-${fromDate}-to-${toDate}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Attendance report exported (mock CSV).');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Attendance Reports</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Analyze student-wise and course-wise attendance percentages with date range filters.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-btn bg-navy px-4 text-[13px] font-semibold text-white transition-colors duration-100 hover:bg-navy/90 dark:bg-primary dark:text-on-primary dark:hover:bg-primary-hover"
        >
          <Download className="size-4" aria-hidden="true" />
          <span>Download Report</span>
        </button>
      </div>

      {/* Sub-navigation */}
      <AttendanceSubNav active="reports" />

      {/* Filter & Mode Card */}
      <Card className="space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Attendance report mode" className="flex flex-wrap items-center gap-2">
            {[
              { id: 'student', label: 'Student-wise Attendance' },
              { id: 'course', label: 'Course-wise Attendance' },
            ].map((mode) => {
              const isActive = reportMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setReportMode(mode.id)}
                  className={cn(
                    'h-8 rounded-btn border px-3.5 text-xs font-semibold transition-colors duration-100',
                    isActive
                      ? 'border-navy bg-navy text-white dark:border-primary dark:bg-primary dark:text-on-primary'
                      : 'border-line bg-surface text-ink-muted hover:bg-surface-elevated hover:text-ink',
                  )}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <div className="w-full sm:w-[250px]">
            <label htmlFor={searchId} className="sr-only">
              Filter by name, roll number, or course
            </label>
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Filter by name, roll no., or course..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor={fromDateId} className="mb-1.5 block text-xs font-semibold text-ink">
              From Date
            </label>
            <input
              id={fromDateId}
              type="date"
              value={fromDate}
              onChange={(event) => setFromDate(event.target.value)}
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] font-medium text-ink tabular transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>

          <div>
            <label htmlFor={toDateId} className="mb-1.5 block text-xs font-semibold text-ink">
              To Date
            </label>
            <input
              id={toDateId}
              type="date"
              value={toDate}
              onChange={(event) => setToDate(event.target.value)}
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] font-medium text-ink tabular transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>

          <div>
            <label htmlFor={standingId} className="mb-1.5 block text-xs font-semibold text-ink">
              Attendance Standing
            </label>
            <div className="relative">
              <select
                id={standingId}
                value={standing}
                onChange={(event) => setStanding(event.target.value)}
                className="h-9 w-full appearance-none rounded-btn border border-line bg-surface-elevated pl-3 pr-8 text-[13px] font-medium text-ink transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
              >
                {STANDING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Report Table Card */}
      <Card className="overflow-hidden">
        {reportMode === 'student' ? (
          filteredStudentRows.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No attendance records match your filters"
              description="Adjust your search query or attendance standing filter."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearch('');
                    setStanding('all');
                  }}
                >
                  Reset filters
                </Button>
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Roll No.
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Student Name
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Course
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Attended / Held
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Attendance %
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Eligibility
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {filteredStudentRows.map((row) => {
                    const isEligible = row.rate >= 75;
                    return (
                      <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                        <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink tabular">{row.rollNo}</td>
                        <td className="px-4 py-3.5 font-semibold text-ink">{row.studentName}</td>
                        <td className="px-4 py-3.5 text-ink">{row.course}</td>
                        <td className="px-4 py-3.5 text-ink tabular">
                          {row.attended} / {row.held}
                        </td>
                        <td
                          className={cn(
                            'px-4 py-3.5 font-semibold tabular',
                            isEligible ? 'text-success' : 'text-danger',
                          )}
                        >
                          {row.rate.toFixed(1)}%
                        </td>
                        <td className="px-6 py-3.5">
                          <Badge tone={isEligible ? 'success' : 'danger'}>{row.eligibility}</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        ) : filteredCourseRows.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No courses match your filters"
            description="Adjust your search query or attendance standing filter."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setStanding('all');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Course
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Program &amp; Section
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Sessions Held
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Avg. Attendance
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Students &lt;75%
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Standing
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredCourseRows.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{row.course}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.section}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{row.sessions}</td>
                    <td className={cn('px-4 py-3.5 font-semibold tabular', row.warnAvg ? 'text-warning' : 'text-success')}>
                      {row.avg}
                    </td>
                    <td className="px-4 py-3.5 text-ink tabular">{row.below75}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={row.tone}>{row.standing}</Badge>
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

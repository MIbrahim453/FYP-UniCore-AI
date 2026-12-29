import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ClipboardCheck, FileBarChart, Search, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import { cn } from '../../../utils/cn';
import ChartTooltip from '../../dashboard/components/ChartTooltip';
import AttendanceSubNav from '../components/AttendanceSubNav';
import {
  ATTENDANCE_CLASS_STATUSES,
  CLASS_STATUS_TONES,
  MOCK_ATTENDANCE_OVERVIEW,
} from '../data/attendance.mock';

export default function AttendanceOverviewPage() {
  const [classStatusFilter, setClassStatusFilter] = useState('all');
  const [courseSearch, setCourseSearch] = useState('');
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();
  const searchId = useId();

  const data = MOCK_ATTENDANCE_OVERVIEW;

  const filteredTodayClasses = useMemo(() => {
    if (classStatusFilter === 'all') return data.todayClasses;
    return data.todayClasses.filter((item) => item.status === classStatusFilter);
  }, [data.todayClasses, classStatusFilter]);

  const filteredCourseAttendance = useMemo(() => {
    const query = courseSearch.trim().toLowerCase();
    if (!query) return data.courseAttendance;
    return data.courseAttendance.filter(
      (item) =>
        item.course.toLowerCase().includes(query) ||
        item.section.toLowerCase().includes(query) ||
        item.standing.toLowerCase().includes(query),
    );
  }, [data.courseAttendance, courseSearch]);

  const barColors = {
    series2: colors.series2,
    series3: colors.series3,
    success: colors.success,
    warning: '#D97706',
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Top Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="primary">Fall 2026 · Active Session</Badge>
            <Badge tone="neutral">{data.dateLabel}</Badge>
          </div>
          <h1 className="mt-2 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Attendance Overview</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Monitor daily class roll calls, course-wise attendance rates, and submission completion across Computer
            Science.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
          <Link
            to="/chair/attendance/reports"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
          >
            <FileBarChart className="size-4" aria-hidden="true" />
            View Reports
          </Link>
          <Link
            to="/chair/attendance/course"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn bg-primary px-3 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
          >
            <ClipboardCheck className="size-4" aria-hidden="true" />
            Mark Course Attendance
          </Link>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <AttendanceSubNav active="overview" />

      {/* Row 1: 4 KPI Cards */}
      <section aria-label="Attendance key metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.kpis.map((kpi) => (
          <Card key={kpi.id} as="article" className="p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
              <Badge tone={kpi.badge.tone}>{kpi.badge.label}</Badge>
            </div>
            <p
              className={cn(
                'mt-2 text-[26px] font-semibold leading-8 tracking-[-0.25px] tabular',
                kpi.dangerValue ? 'text-danger' : 'text-ink',
              )}
            >
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-ink-muted">{kpi.note}</p>
          </Card>
        ))}
      </section>

      {/* Row 2: Attendance Trends + Completion Status */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <Card className="flex flex-col p-6" aria-labelledby="attendance-trends-title">
          <CardHeader
            titleId="attendance-trends-title"
            title="Attendance Trends (Weeks 7–12)"
            description="Weekly department attendance percentage across BS & MS Computer Science"
            action={<Badge tone="neutral">Target: 85%</Badge>}
          />

          <div
            className="mt-5 h-[195px] w-full"
            role="img"
            aria-label={`Weekly attendance rates: ${data.weeklyTrends.map((item) => `${item.week} ${item.rate}%`).join(', ')}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.weeklyTrends} margin={{ top: 22, right: 12, bottom: 2, left: 12 }} barCategoryGap="24%">
                <XAxis
                  dataKey="week"
                  tickLine={false}
                  axisLine={{ stroke: colors.grid }}
                  tick={{ fontSize: 11, fill: colors.axis }}
                  dy={6}
                />
                <YAxis hide domain={[60, 96]} />
                <Tooltip
                  cursor={{ fill: colors.grid, opacity: 0.2 }}
                  content={<ChartTooltip valueLabel="Attendance" formatValue={(value) => `${value}%`} />}
                />
                <Bar dataKey="rate" radius={[6, 6, 0, 0]} maxBarSize={38} isAnimationActive={!reducedMotion}>
                  {data.weeklyTrends.map((entry) => (
                    <Cell key={entry.week} fill={barColors[entry.colorKey] ?? colors.series2} />
                  ))}
                  <LabelList
                    dataKey="rate"
                    position="top"
                    formatter={(value) => `${value}%`}
                    style={{ fontSize: 11, fontWeight: 600, fill: colors.axis }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-6" aria-labelledby="attendance-completion-title">
          <div>
            <CardHeader
              titleId="attendance-completion-title"
              title="Attendance Completion Status"
              description="Today's 12 scheduled classes in DEPT-CS"
            />

            <ul className="mt-5 space-y-3.5">
              {data.completionBreakdown.map((item) => (
                <li key={item.id}>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-ink">{item.label}</span>
                    <span className="font-medium text-ink-muted tabular">{item.summary}</span>
                  </div>
                  <div
                    className="mt-1.5 h-2 overflow-hidden rounded-full bg-chart-track"
                    role="meter"
                    aria-label={item.label}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={item.percent}
                  >
                    <div className={`h-full rounded-full ${item.barClass}`} style={{ width: `${item.percent}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-warning/30 bg-warning-container/60 px-4 py-3 text-xs">
            <p className="text-on-warning-container">2 morning sessions awaiting lecturer submission.</p>
            <Link to="/chair/attendance/course" className="shrink-0 font-semibold text-primary hover:underline">
              Open Roster
            </Link>
          </div>
        </Card>
      </div>

      {/* Row 3: Today's Classes */}
      <Card className="overflow-hidden" aria-labelledby="today-classes-title">
        <div className="flex flex-col gap-3 border-b border-line px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="today-classes-title" className="text-base font-semibold text-ink">
              Today&apos;s Classes
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">Live roll-call status for {data.dateLabel}</p>
          </div>

          <FilterSelect
            label="Filter today's classes by status"
            value={classStatusFilter}
            onChange={setClassStatusFilter}
            options={ATTENDANCE_CLASS_STATUSES}
            placeholder="All Statuses"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Time &amp; Room
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Course
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Section
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Lecturer
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Present / Total
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {filteredTodayClasses.map((row) => (
                <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-3.5 text-ink-muted tabular">{row.timeRoom}</td>
                  <td className="px-4 py-3.5 font-semibold text-ink">{row.course}</td>
                  <td className="px-4 py-3.5 text-ink-muted tabular">{row.section}</td>
                  <td className="px-4 py-3.5 text-ink">{row.lecturer}</td>
                  <td className="px-4 py-3.5 font-semibold text-ink tabular">{row.presentTotal}</td>
                  <td className="px-4 py-3.5">
                    <Badge tone={CLASS_STATUS_TONES[row.status] ?? 'neutral'}>{row.status}</Badge>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Link
                      to={row.status === 'Submitted' ? '/chair/attendance/reports' : '/chair/attendance/course'}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      {row.actionLabel}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Row 4: Course-wise Attendance */}
      <Card className="overflow-hidden" aria-labelledby="course-wise-attendance-title">
        <div className="flex flex-col gap-3 border-b border-line px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="course-wise-attendance-title" className="text-base font-semibold text-ink">
              Course-wise Attendance
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">Cumulative semester attendance rate per course</p>
          </div>

          <div className="relative w-full sm:w-[260px]">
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
              value={courseSearch}
              onChange={(event) => setCourseSearch(event.target.value)}
              placeholder="Search course code or title..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>
        </div>

        {filteredCourseAttendance.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No courses match your search"
            description="Try a different course code, title, or standing."
            action={
              <Button variant="secondary" onClick={() => setCourseSearch('')}>
                Clear search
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
                {filteredCourseAttendance.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{row.course}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.section}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{row.sessions}</td>
                    <td
                      className={cn(
                        'px-4 py-3.5 font-semibold tabular',
                        row.warnAvg ? 'text-warning' : 'text-ink',
                      )}
                    >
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

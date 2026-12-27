import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowLeft, ChartColumn, Layers } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import { cn } from '../../../utils/cn';
import ChartTooltip from '../../dashboard/components/ChartTooltip';
import {
  DEPARTMENT_STATUS_TONES,
  MOCK_DEAN_DEPARTMENT_DETAILS,
  MOCK_DEAN_ENGINEERING_DEPARTMENTS,
} from '../data/departments.mock';

const numberFormat = new Intl.NumberFormat('en-US');

const ACTIVITY_DOT_TONES = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
};

function getInitials(name = '') {
  const parts = name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function buildFallbackDetail(summary) {
  return {
    id: summary.id,
    name: summary.name.replace(/\s*\([^)]*\)$/, ''),
    title: summary.name,
    status: summary.status,
    subtitle: 'School of Engineering · Main Campus',
    kpis: [
      { id: 'faculty', label: 'Faculty Members', value: numberFormat.format(summary.facultyCount), note: 'Active staff' },
      { id: 'students', label: 'Total Students', value: numberFormat.format(summary.studentsCount), note: 'Enrolled headcount' },
      { id: 'programs', label: 'Active Programs', value: numberFormat.format(summary.programsCount), note: 'Degree tracks' },
      { id: 'perf', label: 'Academic Performance', value: '—', note: 'Pending term summary' },
    ],
    overview: 'Departmental overview and retention analytics will appear here once connected to the backend.',
    performanceTrend: [],
    chairperson: {
      name: summary.chairperson,
      initials: getInitials(summary.chairperson),
      roleLine: 'Department Chairperson',
      email: 'chairperson@northbridge.edu',
      term: 'Active Term',
    },
    programsCountLabel: `${summary.programsCount} Active`,
    programs: [],
    courses: [],
    activities: [],
  };
}

export default function DeanDepartmentDetailPage() {
  const { departmentId } = useParams();
  const navigate = useNavigate();
  const { term } = useOutletContext();
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();

  const summary = MOCK_DEAN_ENGINEERING_DEPARTMENTS.find((item) => item.id === departmentId);
  const detail = MOCK_DEAN_DEPARTMENT_DETAILS[departmentId] ?? (summary ? buildFallbackDetail(summary) : null);

  if (!detail) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={Layers}
            title="Department not found"
            description="The requested engineering department could not be found in this preview dataset."
            action={
              <Link to="/dean/departments" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Departments
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const handleCompare = () => navigate('/dean/reports');

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{detail.title}</h1>
            <Badge tone={DEPARTMENT_STATUS_TONES[detail.status] ?? 'neutral'}>{detail.status}</Badge>
          </div>
          <p className="mt-0.5 text-[13px] text-ink-muted">{detail.subtitle}</p>
        </div>

        <Button variant="secondary" onClick={handleCompare} className="self-start sm:self-auto">
          <ChartColumn className="size-4" aria-hidden="true" />
          Compare
        </Button>
      </div>

      {/* Row 1: 4 KPI Cards */}
      <section aria-label="Department performance metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {detail.kpis.map((kpi) => (
          <Card key={kpi.id} as="article" className="p-4">
            <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
            <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-ink-muted tabular">{kpi.note}</p>
          </Card>
        ))}
      </section>

      {/* Row 2: Overview & Performance Chart + Chairperson Profile */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
        <Card className="flex flex-col justify-between p-6" aria-labelledby="dean-dept-overview-title">
          <div>
            <h2 id="dean-dept-overview-title" className="text-base font-semibold text-ink">
              Department Overview &amp; Academic Performance
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">{detail.overview}</p>
          </div>

          {detail.performanceTrend.length > 0 && (
            <div
              className="mt-5 h-[108px] w-full"
              role="img"
              aria-label={`Academic performance trend: ${detail.performanceTrend.map((p) => p.term).join(', ')}`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={detail.performanceTrend} margin={{ top: 10, right: 24, bottom: 2, left: 24 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={colors.grid} />
                  <XAxis
                    dataKey="term"
                    interval={0}
                    tickLine={false}
                    axisLine={{ stroke: colors.grid }}
                    tick={{ fontSize: 10, fill: colors.axis }}
                    dy={6}
                  />
                  <YAxis hide domain={[86, 97]} />
                  <Tooltip
                    cursor={{ stroke: colors.grid }}
                    content={<ChartTooltip valueLabel="Pass Rate" formatValue={(value) => `${value}%`} />}
                  />
                  <Line
                    type="linear"
                    dataKey="rate"
                    stroke={colors.series2}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: colors.series2, strokeWidth: 0 }}
                    isAnimationActive={!reducedMotion}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card className="flex flex-col justify-between p-6" aria-labelledby="dean-chairperson-title">
          <div>
            <h2 id="dean-chairperson-title" className="text-base font-semibold text-ink">
              Chairperson Profile
            </h2>

            <div className="mt-4 flex items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white dark:bg-primary dark:text-on-primary">
                {detail.chairperson.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{detail.chairperson.name}</p>
                <p className="text-xs leading-4 text-ink-muted">{detail.chairperson.roleLine}</p>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-1 border-t border-line pt-4 text-xs text-ink-muted">
            <p className="truncate">{detail.chairperson.email}</p>
            <p className="tabular">{detail.chairperson.term}</p>
          </div>
        </Card>
      </div>

      {/* Row 3: Academic Programs + Active Courses */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Card className="overflow-hidden" aria-labelledby="dean-programs-title">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
            <h2 id="dean-programs-title" className="text-base font-semibold text-ink">
              Academic Programs
            </h2>
            <span className="text-xs font-medium text-ink-muted tabular">{detail.programsCountLabel}</span>
          </div>

          {detail.programs.length === 0 ? (
            <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
              Program enrollment breakdown will appear here once connected to the backend.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[320px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Program
                    </th>
                    <th scope="col" className="px-6 py-3 text-right font-semibold">
                      Students
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {detail.programs.map((program) => (
                    <tr key={program.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-6 py-3.5 font-medium text-ink">{program.name}</td>
                      <td className="px-6 py-3.5 text-right text-ink tabular">
                        {numberFormat.format(program.students)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card className="overflow-hidden" aria-labelledby="dean-courses-title">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
            <h2 id="dean-courses-title" className="text-base font-semibold text-ink">
              Active Courses
            </h2>
            <span className="text-xs font-medium text-ink-muted tabular">{term?.label ?? 'Fall 2026'}</span>
          </div>

          {detail.courses.length === 0 ? (
            <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
              Course offerings for this term will appear here once connected to the backend.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Course
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Instructor
                    </th>
                    <th scope="col" className="px-6 py-3 text-right font-semibold">
                      Enrolled
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {detail.courses.map((course) => (
                    <tr key={course.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-6 py-3.5 font-medium text-ink">{course.name}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{course.instructor}</td>
                      <td className="px-6 py-3.5 text-right text-ink tabular">
                        {numberFormat.format(course.enrolled)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Row 4: Department Activity */}
      <Card className="p-6" aria-labelledby="dean-dept-activity-title">
        <h2 id="dean-dept-activity-title" className="text-base font-semibold text-ink">
          Department Activity
        </h2>

        {detail.activities.length === 0 ? (
          <p className="mt-4 text-[13px] text-ink-muted">No recent departmental activity recorded.</p>
        ) : (
          <ol className="mt-3 divide-y divide-line">
            {detail.activities.map((activity) => (
              <li key={activity.id} className="flex items-start gap-3 py-3 last:pb-0">
                <span
                  className={cn(
                    'mt-1.5 size-2 shrink-0 rounded-full',
                    ACTIVITY_DOT_TONES[activity.tone] ?? ACTIVITY_DOT_TONES.primary,
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[13px] leading-5 text-ink">{activity.text}</p>
                  <p className="mt-0.5 text-xs text-ink-muted tabular">{activity.time}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Card>
    </div>
  );
}

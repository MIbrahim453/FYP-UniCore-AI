import { useNavigate, useOutletContext } from 'react-router-dom';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import {
  AlertTriangle,
  BellRing,
  BookOpen,
  CalendarDays,
  CalendarX2,
  FileCheck,
  UserPlus,
} from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import { cn } from '../../../utils/cn';
import ChartTooltip from '../components/ChartTooltip';
import FacultyWorkloadCard from '../components/FacultyWorkloadCard';
import { MOCK_CHAIR_DASHBOARD } from '../data/chairDashboard.mock';

// The chairperson dashboard API is not connected yet; data comes from an isolated mock module.
const IS_SAMPLE_DATA = true;
const numberFormat = new Intl.NumberFormat('en-US');

const ACTIVITY_DOT_TONES = {
  success: 'bg-success',
  primary: 'bg-primary',
  warning: 'bg-warning',
};

export default function ChairpersonDashboardPage() {
  const { term } = useOutletContext();
  const navigate = useNavigate();
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();
  const data = MOCK_CHAIR_DASHBOARD[term.id];

  const handleTaskAction = (task) => {
    toast.info(`${task.action}: ${task.title}`, {
      description: 'Department task workflows are not connected to the backend yet. No changes were made.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
            {data?.departmentName ?? 'Department of Computer Science'}
          </h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Operational overview of allocations, timetable conflicts, attendance, and DMC workflows.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:max-w-[440px] lg:justify-end">
          <Button size="sm" variant="secondary" onClick={() => navigate('/chair/faculty')}>
            <UserPlus className="size-3.5" aria-hidden="true" />
            Add Faculty
          </Button>
          <Button size="sm" variant="secondary" onClick={() => navigate('/chair/students')}>
            <UserPlus className="size-3.5" aria-hidden="true" />
            Add Student
          </Button>
          <Button size="sm" variant="secondary" onClick={() => navigate('/chair/courses')}>
            <BookOpen className="size-3.5" aria-hidden="true" />
            Manage Courses
          </Button>
          <Button size="sm" variant="secondary" onClick={() => navigate('/chair/timetable')}>
            <CalendarDays className="size-3.5" aria-hidden="true" />
            Generate Timetable
          </Button>
          <Button size="sm" onClick={() => navigate('/chair/dmc')}>
            <FileCheck className="size-3.5" aria-hidden="true" />
            Review DMCs
          </Button>
        </div>
      </div>

      {!data ? (
        <Card>
          <EmptyState
            icon={CalendarX2}
            title={`No department overview data for ${term.label}`}
            description="Department operational metrics for this academic session are not available. Switch back to the active session to view the overview."
          />
        </Card>
      ) : (
        <>
          {/* Row 1–2: 8 KPI Cards (4x2) */}
          <section aria-label="Department key metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {data.kpis.map((kpi) => (
              <Card key={kpi.id} as="article" className="p-4">
                <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
                <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
                  {kpi.value}
                </p>
                <div className="mt-1.5">
                  {kpi.badge ? (
                    <Badge tone={kpi.badge.tone}>{kpi.badge.label}</Badge>
                  ) : (
                    <p className="text-xs text-ink-muted tabular">{kpi.note}</p>
                  )}
                </div>
              </Card>
            ))}
          </section>

          {/* Row 3: Faculty Workload Chart + Course Allocation Distribution */}
          <div className="grid gap-4 xl:grid-cols-2">
            <FacultyWorkloadCard
              title="Faculty Workload Chart"
              rightLabel={data.workloadTotalLabel}
              workload={data.workload}
            />

            <Card className="p-6" aria-labelledby="chair-allocation-dist-title">
              <CardHeader
                titleId="chair-allocation-dist-title"
                title="Course Allocation Distribution"
                action={<span className="text-xs font-medium text-ink-muted tabular">{data.allocationTotalLabel}</span>}
              />

              <ul className="mt-4 space-y-3.5">
                {data.allocationDistribution.map((item) => (
                  <li key={item.id}>
                    <div className="flex items-center justify-between gap-3 text-[13px]">
                      <span className="truncate font-medium text-ink">{item.label}</span>
                      <span className="shrink-0 font-semibold text-ink tabular">
                        {item.count} ({item.share}%)
                      </span>
                    </div>
                    <div
                      className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-chart-track"
                      role="meter"
                      aria-label={item.label}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={item.share}
                    >
                      <div className={`h-full rounded-full ${item.barClass}`} style={{ width: `${item.share}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Row 4: Student Enrollment Trend + Attendance Trend */}
          <div className="grid gap-4 xl:grid-cols-2">
            <Card className="flex flex-col p-6" aria-labelledby="chair-enrollment-trend-title">
              <CardHeader
                titleId="chair-enrollment-trend-title"
                title="Student Enrollment Trend"
                action={
                  <span className="text-xs font-medium text-ink-muted tabular">
                    {data.enrollmentTrend.rangeLabel}
                  </span>
                }
              />

              <div
                className="mt-5 h-[140px] w-full"
                role="img"
                aria-label={`Department enrollment trend: ${data.enrollmentTrend.points.map((p) => `${p.term} ${numberFormat.format(p.headcount)}`).join(', ')}`}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.enrollmentTrend.points} margin={{ top: 10, right: 16, bottom: 2, left: 16 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={colors.grid} />
                    <XAxis
                      dataKey="term"
                      interval={0}
                      tickLine={false}
                      axisLine={{ stroke: colors.grid }}
                      tick={{ fontSize: 10, fill: colors.axis }}
                      dy={6}
                    />
                    <YAxis hide domain={[1500, 1900]} />
                    <Tooltip
                      cursor={{ stroke: colors.grid }}
                      content={
                        <ChartTooltip
                          valueLabel="Students"
                          formatValue={(value) => numberFormat.format(value)}
                        />
                      }
                    />
                    <Line
                      type="linear"
                      dataKey="headcount"
                      stroke={colors.series1}
                      strokeWidth={2}
                      dot={({ cx, cy, index }) => (
                        <circle
                          key={`chair-enr-${index}`}
                          cx={cx}
                          cy={cy}
                          r={3.5}
                          fill={index === data.enrollmentTrend.points.length - 1 ? colors.series2 : colors.series1}
                        />
                      )}
                      activeDot={{ r: 5, fill: colors.series2, strokeWidth: 0 }}
                      isAnimationActive={!reducedMotion}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="flex flex-col p-6" aria-labelledby="chair-attendance-trend-title">
              <CardHeader
                titleId="chair-attendance-trend-title"
                title="Attendance Trend"
                action={<span className="text-xs font-medium text-ink-muted">Weekly Avg %</span>}
              />

              <div
                className="mt-5 h-[140px] w-full"
                role="img"
                aria-label={`Weekly attendance average: ${data.attendanceTrend.points.map((p) => p.week).join(', ')}`}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.attendanceTrend.points} margin={{ top: 10, right: 20, bottom: 2, left: 20 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={colors.grid} />
                    <XAxis
                      dataKey="week"
                      interval={0}
                      tickLine={false}
                      axisLine={{ stroke: colors.grid }}
                      tick={{ fontSize: 10, fill: colors.axis }}
                      dy={6}
                    />
                    <YAxis hide domain={[80, 98]} />
                    <Tooltip
                      cursor={{ stroke: colors.grid }}
                      content={<ChartTooltip valueLabel="Attendance" formatValue={(value) => `${value}%`} />}
                    />
                    <Line
                      type="linear"
                      dataKey="rate"
                      stroke={colors.success}
                      strokeWidth={2}
                      dot={{ r: 3.5, fill: colors.success, strokeWidth: 0 }}
                      activeDot={{ r: 5, fill: colors.success, strokeWidth: 0 }}
                      isAnimationActive={!reducedMotion}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Row 5: Today's Academic Activities + Pending Department Tasks */}
          <div className="grid gap-4 xl:grid-cols-2">
            <Card className="p-6" aria-labelledby="chair-today-activities-title">
              <CardHeader titleId="chair-today-activities-title" title="Today's Academic Activities" />

              <ul className="mt-3 divide-y divide-line">
                {data.todayActivities.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-4 py-3.5 last:pb-0">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular">{item.meta}</p>
                    </div>
                    <Badge tone={item.tone}>{item.status}</Badge>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6" aria-labelledby="chair-pending-tasks-title">
              <CardHeader titleId="chair-pending-tasks-title" title="Pending Department Tasks" />

              <ul className="mt-3 divide-y divide-line">
                {data.pendingTasks.map((task) => (
                  <li key={task.id} className="flex items-center justify-between gap-4 py-3.5 last:pb-0">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{task.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{task.meta}</p>
                    </div>
                    <Button
                      size="xs"
                      variant={task.emphasis ? 'primary' : 'secondary'}
                      onClick={() => handleTaskAction(task)}
                      className={!task.emphasis ? 'text-primary hover:text-primary' : undefined}
                      aria-label={`${task.action}: ${task.title}`}
                    >
                      {task.action}
                    </Button>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Row 6: Recent Faculty Activities + Alerts & Notifications */}
          <div className="grid gap-4 xl:grid-cols-2">
            <Card className="p-6" aria-labelledby="chair-faculty-activities-title">
              <CardHeader titleId="chair-faculty-activities-title" title="Recent Faculty Activities" />

              <ol className="mt-3 divide-y divide-line">
                {data.recentFacultyActivities.map((activity) => (
                  <li key={activity.id} className="flex items-start gap-3 py-3.5 last:pb-0">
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
            </Card>

            <Card className="p-6" aria-labelledby="chair-alerts-title">
              <CardHeader titleId="chair-alerts-title" title="Alerts & Notifications" />

              <ul className="mt-4 space-y-3">
                {data.alerts.map((alert) => {
                  const isDanger = alert.tone === 'danger';
                  const Icon = isDanger ? AlertTriangle : BellRing;
                  return (
                    <li
                      key={alert.id}
                      className={cn(
                        'flex items-start gap-2.5 rounded-lg border px-4 py-3 text-[13px] leading-5',
                        isDanger
                          ? 'border-danger/30 bg-danger-container text-on-danger-container'
                          : 'border-warning/30 bg-warning-container text-on-warning-container',
                      )}
                    >
                      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span>{alert.text}</span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

import { useId, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChevronDown } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import ChartTooltip from '../../dashboard/components/ChartTooltip';
import {
  COMPARISON_LEVELS,
  COMPARISON_TERMS,
  MOCK_DEPARTMENT_COMPARISON,
} from '../data/departmentComparison.mock';

// Cross-departmental comparison API is not connected yet; data uses isolated mock fixtures.
const IS_SAMPLE_DATA = true;
const numberFormat = new Intl.NumberFormat('en-US');

function CompactSelect({ label, value, onChange, options }) {
  const id = useId();
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 cursor-pointer appearance-none rounded-btn border border-line bg-surface pl-3 pr-9 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-surface text-ink">
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
        aria-hidden="true"
      />
    </div>
  );
}

function MultiSeriesTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-btn border border-line bg-surface px-3 py-2 text-xs shadow-pop">
      <p className="font-semibold text-ink">{label}</p>
      <ul className="mt-1 space-y-0.5 tabular">
        {payload.map((entry) => (
          <li key={entry.dataKey} className="flex items-center justify-between gap-4 text-ink-muted">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ backgroundColor: entry.color }} aria-hidden="true" />
              {entry.name}
            </span>
            <span className="font-semibold text-ink">{entry.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DepartmentComparisonPage() {
  const [selectedTerm, setSelectedTerm] = useState(COMPARISON_TERMS[0]);
  const [selectedLevel, setSelectedLevel] = useState(COMPARISON_LEVELS[0]);
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();

  const { enrollment, workload, courses, performanceTrends, summaryRows } = MOCK_DEPARTMENT_COMPARISON;
  const maxEnrollment = Math.max(...enrollment.map((item) => item.headcount), 1);
  const maxWorkload = 16.5;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Department Comparison</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Cross-departmental enrollment, faculty workload, course distribution, and performance trends.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <CompactSelect
            label="Select academic term"
            value={selectedTerm}
            onChange={setSelectedTerm}
            options={COMPARISON_TERMS}
          />
          <CompactSelect
            label="Select program level"
            value={selectedLevel}
            onChange={setSelectedLevel}
            options={COMPARISON_LEVELS}
          />
        </div>
      </div>

      {/* Row 1: Enrollment Comparisons + Faculty Workload */}
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="p-6" aria-labelledby="enrollment-comparisons-title">
          <CardHeader titleId="enrollment-comparisons-title" title="Enrollment Comparisons" />

          <ul className="mt-5 space-y-3.5">
            {enrollment.map((dept) => {
              const width = (dept.headcount / maxEnrollment) * 92;
              return (
                <li key={dept.id}>
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="truncate font-medium text-ink">{dept.name}</span>
                    <span className="shrink-0 font-semibold text-ink tabular">
                      {numberFormat.format(dept.headcount)}
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-chart-track"
                    role="meter"
                    aria-label={`${dept.name} enrollment`}
                    aria-valuemin={0}
                    aria-valuemax={maxEnrollment}
                    aria-valuenow={dept.headcount}
                  >
                    <div className={`h-full rounded-full ${dept.barClass}`} style={{ width: `${width}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="p-6" aria-labelledby="workload-comparisons-title">
          <CardHeader titleId="workload-comparisons-title" title="Faculty Workload (Avg. Credit Hrs)" />

          <ul className="mt-5 space-y-3.5">
            {workload.map((dept) => {
              const width = Math.min(96, (dept.hours / maxWorkload) * 100);
              return (
                <li key={dept.id}>
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="truncate font-medium text-ink">{dept.name}</span>
                    <span className="shrink-0 font-semibold text-ink tabular">{dept.label}</span>
                  </div>
                  <div
                    className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-chart-track"
                    role="meter"
                    aria-label={`${dept.name} average workload`}
                    aria-valuemin={0}
                    aria-valuemax={18}
                    aria-valuenow={dept.hours}
                  >
                    <div className={`h-full rounded-full ${dept.barClass}`} style={{ width: `${width}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      {/* Row 2: Course Distribution + Academic Performance Trends */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Card className="flex flex-col p-6" aria-labelledby="course-distribution-title">
          <CardHeader titleId="course-distribution-title" title="Course Distribution" />

          <div
            className="mt-5 h-[160px] w-full"
            role="img"
            aria-label={`Course counts: ${courses.map((item) => `${item.department} ${item.count}`).join(', ')}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courses} margin={{ top: 10, right: 12, bottom: 2, left: 12 }} barCategoryGap="24%">
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={{ stroke: colors.grid }}
                  tick={{ fontSize: 11, fill: colors.axis }}
                  dy={6}
                />
                <YAxis hide domain={[0, 38]} />
                <Tooltip
                  cursor={{ fill: colors.grid, opacity: 0.25 }}
                  content={<ChartTooltip valueLabel="Courses" />}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={42} isAnimationActive={!reducedMotion}>
                  {courses.map((entry) => (
                    <Cell key={entry.id} fill={colors[entry.colorKey] ?? colors.series2} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col p-6" aria-labelledby="comparison-perf-trends-title">
          <CardHeader titleId="comparison-perf-trends-title" title="Academic Performance Trends" />

          <div
            className="mt-5 h-[160px] w-full"
            role="img"
            aria-label="Multi-department pass rate trends from Spring 25 to Fall 26"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceTrends} margin={{ top: 10, right: 20, bottom: 2, left: 20 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={colors.grid} />
                <XAxis
                  dataKey="term"
                  interval={0}
                  tickLine={false}
                  axisLine={{ stroke: colors.grid }}
                  tick={{ fontSize: 10, fill: colors.axis }}
                  dy={6}
                />
                <YAxis hide domain={[84, 98]} />
                <Tooltip cursor={{ stroke: colors.grid }} content={<MultiSeriesTooltip />} />
                <Line
                  type="linear"
                  dataKey="dsai"
                  name="DSAI"
                  stroke={colors.ai}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                  isAnimationActive={!reducedMotion}
                />
                <Line
                  type="linear"
                  dataKey="cs"
                  name="CS"
                  stroke={colors.series1}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                  isAnimationActive={!reducedMotion}
                />
                <Line
                  type="linear"
                  dataKey="ee"
                  name="EE"
                  stroke={colors.series2}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                  isAnimationActive={!reducedMotion}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Row 3: Comparison Summary Table */}
      <Card className="overflow-hidden" aria-label="Department comparison metrics table">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Department
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Students
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Avg. Workload
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Courses
                </th>
                <th scope="col" className="px-6 py-3 text-right font-semibold">
                  Pass Rate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {summaryRows.map((row) => (
                <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-4 font-semibold text-ink">{row.name}</td>
                  <td className="px-4 py-4 text-right font-medium text-ink tabular">
                    {numberFormat.format(row.students)}
                  </td>
                  <td className="px-4 py-4 text-right text-ink-muted tabular">{row.avgWorkload}</td>
                  <td className="px-4 py-4 text-right font-medium text-ink tabular">{row.courses}</td>
                  <td className="px-6 py-4 text-right font-semibold text-ink tabular">{row.passRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

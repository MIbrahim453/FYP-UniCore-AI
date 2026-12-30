import { useId, useMemo, useState } from 'react';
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
import { Download, Search } from 'lucide-react';
import { toast } from 'sonner';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import ChartTooltip from '../../dashboard/components/ChartTooltip';
import { MOCK_ANALYTICS_DATA } from '../data/analyticsReports.mock';

// Analytics & reporting API is not connected yet; figures use isolated mock fixtures.
const IS_SAMPLE_DATA = true;
const numberFormat = new Intl.NumberFormat('en-US');

function exportFacultyCsv(rows, filename) {
  const header = ['Faculty', 'Enrolled Students'];
  const lines = [
    ['UniCore Analytics Summary', 'Sample data for UI preview - not live institutional records'].join(','),
    '',
    header.join(','),
    ...rows.map((row) => `"${row.faculty}",${row.students}`),
  ];
  const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function RetentionTooltip({ active, payload, label }) {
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

export default function AnalyticsReportsPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();
  const searchId = useId();

  const { kpis, enrollmentByFaculty, retentionTrend, reportLibrary } = MOCK_ANALYTICS_DATA;

  const categories = useMemo(
    () => Array.from(new Set(reportLibrary.map((item) => item.category))),
    [reportLibrary],
  );

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase();
    return reportLibrary.filter((rep) => {
      if (categoryFilter !== 'all' && rep.category !== categoryFilter) return false;
      if (!query) return true;
      return (
        rep.name.toLowerCase().includes(query) ||
        rep.category.toLowerCase().includes(query) ||
        rep.scope.toLowerCase().includes(query)
      );
    });
  }, [reportLibrary, search, categoryFilter]);

  const handleExportSummary = () => {
    exportFacultyCsv(enrollmentByFaculty, 'unicore-analytics-summary.csv');
    toast.success('Analytics summary exported', {
      description: 'CSV downloaded (marked as sample preview data).',
    });
  };

  const handleDownloadReport = (report) => {
    exportFacultyCsv(
      enrollmentByFaculty,
      `${report.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`,
    );
    toast.info(`Exported preview: ${report.name}`, {
      description: 'Live report generation API is not connected yet; sample CSV downloaded.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Analytics &amp; Reports</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            University-wide enrollment analytics, retention metrics, and institutional compliance reports.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button onClick={handleExportSummary} className="self-start sm:self-auto">
          <Download className="size-4" aria-hidden="true" />
          Export CSV Summary
        </Button>
      </div>

      {/* KPI Strip */}
      <section aria-label="Institutional analytics highlights" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.id} as="article" className="p-4">
            <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
            <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
              {kpi.value}
            </p>
            {kpi.badge && (
              <Badge tone={kpi.badge.tone} className="mt-1.5">
                {kpi.badge.label}
              </Badge>
            )}
          </Card>
        ))}
      </section>

      {/* Charts Row */}
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="flex flex-col p-6" aria-labelledby="analytics-faculty-enrollment-title">
          <CardHeader
            titleId="analytics-faculty-enrollment-title"
            title="Enrollment by Faculty"
            description="Active student headcount across major faculties"
          />

          <div
            className="mt-5 h-[220px] w-full"
            role="img"
            aria-label={`Enrollment by faculty: ${enrollmentByFaculty.map((f) => `${f.faculty} ${numberFormat.format(f.students)}`).join(', ')}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={enrollmentByFaculty} margin={{ top: 10, right: 12, bottom: 4, left: -8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={colors.grid} />
                <XAxis
                  dataKey="faculty"
                  tickLine={false}
                  axisLine={{ stroke: colors.grid }}
                  tick={{ fontSize: 11, fill: colors.axis }}
                  dy={6}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 10, fill: colors.axis }}
                  width={38}
                />
                <Tooltip
                  cursor={{ fill: colors.grid, opacity: 0.25 }}
                  content={
                    <ChartTooltip
                      valueLabel="Students"
                      formatValue={(value) => numberFormat.format(value)}
                    />
                  }
                />
                <Bar dataKey="students" radius={[6, 6, 0, 0]} maxBarSize={42} isAnimationActive={!reducedMotion}>
                  {enrollmentByFaculty.map((entry) => (
                    <Cell key={entry.faculty} fill={colors[entry.colorKey] ?? colors.series2} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col p-6" aria-labelledby="analytics-retention-title">
          <CardHeader
            titleId="analytics-retention-title"
            title="Retention & Graduation Trends"
            description="5-year institutional student outcomes (2022–2026)"
          />

          <div
            className="mt-5 h-[220px] w-full"
            role="img"
            aria-label="5-year retention and graduation percentage trend"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={retentionTrend} margin={{ top: 10, right: 16, bottom: 4, left: -8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={colors.grid} />
                <XAxis
                  dataKey="year"
                  tickLine={false}
                  axisLine={{ stroke: colors.grid }}
                  tick={{ fontSize: 11, fill: colors.axis }}
                  dy={6}
                />
                <YAxis
                  domain={[82, 96]}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 10, fill: colors.axis }}
                  width={42}
                />
                <Tooltip cursor={{ stroke: colors.grid }} content={<RetentionTooltip />} />
                <Line
                  type="linear"
                  dataKey="retention"
                  name="Retention"
                  stroke={colors.series2}
                  strokeWidth={2}
                  dot={{ r: 3.5, fill: colors.series2, strokeWidth: 0 }}
                  isAnimationActive={!reducedMotion}
                />
                <Line
                  type="linear"
                  dataKey="graduation"
                  name="Graduation"
                  stroke={colors.success}
                  strokeWidth={2}
                  dot={{ r: 3.5, fill: colors.success, strokeWidth: 0 }}
                  isAnimationActive={!reducedMotion}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Report Library Table */}
      <Card className="overflow-hidden" aria-labelledby="report-library-title">
        <div className="flex flex-col gap-3 border-b border-line px-6 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="report-library-title" className="text-base font-semibold text-ink">
              Institutional Report Library
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">Standard accreditation, governance, and academic exports</p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-[240px]">
              <label htmlFor={searchId} className="sr-only">
                Search reports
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
                placeholder="Search reports..."
                className="h-9 w-full rounded-btn border border-line bg-surface-elevated pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
            </div>

            <FilterSelect
              label="Filter by category"
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={categories}
              placeholder="All Categories"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Report Name
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Category
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Scope
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Last Generated
                </th>
                <th scope="col" className="px-6 py-3 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {filteredReports.map((report) => (
                <tr key={report.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-4 font-semibold text-ink">{report.name}</td>
                  <td className="px-4 py-4">
                    <Badge tone={report.category === 'AI Governance' ? 'ai' : 'primary'}>{report.category}</Badge>
                  </td>
                  <td className="px-4 py-4 text-ink-muted">{report.scope}</td>
                  <td className="px-4 py-4 text-ink-muted tabular">{report.generated}</td>
                  <td className="px-6 py-4 text-right">
                    <Button size="xs" variant="secondary" onClick={() => handleDownloadReport(report)}>
                      <Download className="size-3.5" aria-hidden="true" />
                      Export CSV
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

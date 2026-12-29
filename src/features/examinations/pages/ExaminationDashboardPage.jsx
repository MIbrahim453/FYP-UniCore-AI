import { Link } from 'react-router-dom';
import { Calendar, Plus } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import { Card, CardHeader } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import ExaminationSubNav from '../components/ExaminationSubNav';
import { MOCK_EXAMINATION_DASHBOARD } from '../data/examinations.mock';

export default function ExaminationDashboardPage() {
  const data = MOCK_EXAMINATION_DASHBOARD;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Top Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <Badge tone="primary">{data.cycleLabel}</Badge>
          <h1 className="mt-2 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
            Examination Dashboard
          </h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Track upcoming Computer Science examinations, invigilation readiness, pending marks, and completed
            assessments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 lg:flex-col lg:items-start">
          <Link
            to="/chair/examinations/schedule"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
          >
            <Calendar className="size-4" aria-hidden="true" />
            View Schedule
          </Link>
          <Link
            to="/chair/examinations/create"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn bg-primary px-3 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
          >
            <Plus className="size-4" aria-hidden="true" />
            Create Examination
          </Link>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <ExaminationSubNav active="dashboard" />

      {/* Row 1: 4 KPI Cards */}
      <section aria-label="Examination summary metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.kpis.map((kpi) => (
          <Card key={kpi.id} as="article" className={cn('p-4', kpi.borderClass)}>
            <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
            <p className={cn('mt-1.5 text-[28px] font-semibold leading-9 tracking-[-0.25px] tabular', kpi.valueClass)}>
              {kpi.value}
            </p>
            <p className="mt-1 text-xs text-ink-muted">{kpi.note}</p>
          </Card>
        ))}
      </section>

      {/* Row 2: Examination Progress + Pending Marks Submission */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)]">
        <Card className="p-6" aria-labelledby="exam-progress-title">
          <CardHeader
            titleId="exam-progress-title"
            title="Examination Progress"
            description="Fall 2026 lifecycle across 22 scheduled exams"
          />

          <ul className="mt-5 space-y-4">
            {data.lifecycleProgress.map((item) => (
              <li key={item.id}>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-ink">{item.label}</span>
                  <span className={cn('font-semibold tabular', item.summaryClass)}>{item.summary}</span>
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
        </Card>

        <Card className="overflow-hidden" aria-labelledby="pending-marks-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-6 py-4">
            <div>
              <h2 id="pending-marks-title" className="text-base font-semibold text-ink">
                Pending Marks Submission
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">Conducted examinations awaiting grade entry</p>
            </div>
            <Link to="/chair/examinations/reports" className="text-xs font-semibold text-primary hover:underline">
              View Reports
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Course
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Lecturer
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Due Date
                  </th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {data.pendingMarks.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{row.course}</td>
                    <td className="px-4 py-3.5 text-ink">{row.lecturer}</td>
                    <td className="px-4 py-3.5 text-ink-muted tabular">{row.dueDate}</td>
                    <td className="px-6 py-3.5 text-right">
                      <Badge tone={row.tone} className="tabular">
                        {row.progress}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Row 3: Upcoming Examinations + Completed Examinations */}
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="overflow-hidden" aria-labelledby="upcoming-exams-title">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
            <h2 id="upcoming-exams-title" className="text-base font-semibold text-ink">
              Upcoming Examinations
            </h2>
            <Link to="/chair/examinations/schedule" className="text-xs font-semibold text-primary hover:underline">
              Full Schedule
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Examination
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Date &amp; Room
                  </th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {data.upcomingExams.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{row.title}</td>
                    <td className="px-4 py-3.5 text-ink-muted tabular">{row.schedule}</td>
                    <td className="px-6 py-3.5 text-right">
                      <Link
                        to="/chair/examinations/details"
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        Inspect
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="overflow-hidden" aria-labelledby="completed-exams-title">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
            <h2 id="completed-exams-title" className="text-base font-semibold text-ink">
              Completed Examinations
            </h2>
            <Badge tone="success">Verified</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Examination
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Mean Score
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {data.completedExams.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{row.title}</td>
                    <td className="px-4 py-3.5 font-semibold text-ink tabular">{row.meanScore}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone="success">{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

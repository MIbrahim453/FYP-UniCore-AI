import { useNavigate, useOutletContext } from 'react-router-dom';
import { CalendarX2, FileCheck } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card, CardHeader } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import AcademicActivityTrendChart from '../components/AcademicActivityTrendChart';
import DepartmentPerformanceChart from '../components/DepartmentPerformanceChart';
import FacultyWorkloadCard from '../components/FacultyWorkloadCard';
import { MOCK_DEAN_DASHBOARD } from '../data/deanDashboard.mock';

// The faculty dashboard API is not connected yet; data comes from an isolated mock module.
const IS_SAMPLE_DATA = true;
const numberFormat = new Intl.NumberFormat('en-US');

const NOTIFICATION_DOT_TONES = {
  warning: 'bg-warning',
  success: 'bg-success',
  primary: 'bg-primary',
  ai: 'bg-ai',
};

export default function DeanDashboardPage() {
  const { term } = useOutletContext();
  const navigate = useNavigate();
  const data = MOCK_DEAN_DASHBOARD[term.id];

  const handleInboxAction = (item) => {
    toast.info(`${item.action}: ${item.title}`, {
      description: 'Approval workflows are not connected to the backend yet. No decision was recorded.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
            {data?.facultyName ?? 'School of Engineering'} Overview
          </h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Monitor departmental performance, faculty workloads, and pending academic approvals.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>

        <Button onClick={() => navigate('/dean/dmc-approvals')} className="self-start sm:self-auto">
          <FileCheck className="size-4" aria-hidden="true" />
          Review {data?.dmcPendingCount ?? 0} DMCs
        </Button>
      </div>

      {!data ? (
        <Card>
          <EmptyState
            icon={CalendarX2}
            title={`No faculty overview data for ${term.label}`}
            description="Departmental metrics for this academic session are not available. Switch back to the active session to view the overview."
          />
        </Card>
      ) : (
        <>
          {/* Row 1: 6 KPI Cards */}
          <section
            aria-label="Faculty key metrics"
            className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6"
          >
            {data.kpis.map((kpi) => (
              <Card key={kpi.id} as="article" className="flex flex-col justify-between p-4">
                <div>
                  <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
                  <p className="mt-1 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
                    {kpi.value}
                  </p>
                </div>
                <div className="mt-2">
                  {kpi.badge ? (
                    <Badge tone={kpi.badge.tone} className="whitespace-normal leading-4">
                      {kpi.badge.label}
                    </Badge>
                  ) : (
                    <p className="text-xs text-ink-muted tabular">{kpi.note}</p>
                  )}
                </div>
              </Card>
            ))}
          </section>

          {/* Row 2: Department Student Enrollment + Department Performance Index */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            <Card className="p-6" aria-labelledby="dean-dept-enrollment-title">
              <CardHeader
                titleId="dean-dept-enrollment-title"
                title="Department Student Enrollment"
                action={<span className="text-xs font-medium text-ink-muted tabular">{term.label}</span>}
              />

              <ul className="mt-5 space-y-3.5">
                {(() => {
                  const maxHeadcount = Math.max(...data.enrollment.map((d) => d.headcount), 1);
                  return data.enrollment.map((dept) => {
                    const width = (dept.headcount / maxHeadcount) * 90;
                    return (
                      <li key={dept.name}>
                        <div className="flex items-center justify-between gap-3 text-[13px]">
                          <span className="truncate font-medium text-ink">{dept.name}</span>
                          <span className="shrink-0 text-ink-muted tabular">
                            {numberFormat.format(dept.headcount)}
                          </span>
                        </div>
                        <div
                          className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-chart-track"
                          role="meter"
                          aria-label={`${dept.name} enrollment`}
                          aria-valuemin={0}
                          aria-valuemax={maxHeadcount}
                          aria-valuenow={dept.headcount}
                        >
                          <div className={`h-full rounded-full ${dept.barClass}`} style={{ width: `${width}%` }} />
                        </div>
                      </li>
                    );
                  });
                })()}
              </ul>
            </Card>

            <DepartmentPerformanceChart performance={data.performance} />
          </div>

          {/* Row 3: Faculty Workload Overview + Academic Activity Trends */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <FacultyWorkloadCard workload={data.workload} />
            <AcademicActivityTrendChart trends={data.activityTrends} />
          </div>

          {/* Row 4: Pending Approval Inbox + Faculty Notifications & Activity */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
            <Card className="overflow-hidden" aria-labelledby="dean-approval-inbox-title">
              <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
                <h2 id="dean-approval-inbox-title" className="text-base font-semibold text-ink">
                  Pending Approval Inbox
                </h2>
                <Badge tone="warning">{data.pendingInbox.awaitingCount} Awaiting</Badge>
              </div>

              <ul className="divide-y divide-line">
                {data.pendingInbox.items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-4 px-6 py-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{item.meta}</p>
                    </div>
                    <Button
                      size="xs"
                      variant={item.emphasis ? 'primary' : 'secondary'}
                      onClick={() => handleInboxAction(item)}
                      aria-label={`${item.action}: ${item.title}`}
                    >
                      {item.action}
                    </Button>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6" aria-labelledby="dean-notifications-title">
              <CardHeader titleId="dean-notifications-title" title="Faculty Notifications & Activity" />

              <ol className="mt-3 divide-y divide-line">
                {data.notifications.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 py-3 last:pb-0">
                    <span
                      className={cn(
                        'mt-1.5 size-2 shrink-0 rounded-full',
                        NOTIFICATION_DOT_TONES[item.tone] ?? NOTIFICATION_DOT_TONES.primary,
                      )}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[13px] leading-5 text-ink">{item.text}</p>
                      <p className="mt-0.5 text-xs text-ink-muted tabular">{item.time}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          {/* Row 5: Department Status Overview */}
          <Card className="overflow-hidden" aria-labelledby="dean-dept-status-title">
            <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
              <h2 id="dean-dept-status-title" className="text-base font-semibold text-ink">
                Department Status Overview
              </h2>
              <span className="text-xs font-medium text-ink-muted">{data.facultyName}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Department
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Chairperson
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      Students
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Workload
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {data.departmentStatus.map((dept) => (
                    <tr key={dept.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-6 py-3.5 font-semibold text-ink">{dept.name}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{dept.chairperson}</td>
                      <td className="px-4 py-3.5 text-right text-ink tabular">
                        {numberFormat.format(dept.students)}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge tone={dept.workloadTone}>{dept.workload}</Badge>
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge tone="success">{dept.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

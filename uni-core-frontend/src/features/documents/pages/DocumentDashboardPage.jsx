import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileClock,
  FileText,
  FileX2,
  Inbox,
  XCircle,
} from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import DocumentsSubNav from '../components/DocumentsSubNav';
import { MOCK_DOCUMENTS_DASHBOARD } from '../data/documents.mock';

const KPI_ICONS = {
  total: { Icon: FileText, boxClass: 'bg-primary-container text-on-primary-container' },
  pending: { Icon: Clock, boxClass: 'bg-warning-container text-on-warning-container' },
  approved: { Icon: CheckCircle2, boxClass: 'bg-success-container text-on-success-container' },
  rejected: { Icon: XCircle, boxClass: 'bg-danger-container text-on-danger-container' },
};

const ACTIVITY_ICONS = {
  warning: { Icon: FileClock, boxClass: 'bg-warning-container text-on-warning-container' },
  success: { Icon: FileCheck2, boxClass: 'bg-success-container text-on-success-container' },
  primary: { Icon: FileText, boxClass: 'bg-primary-container text-on-primary-container' },
  danger: { Icon: FileX2, boxClass: 'bg-danger-container text-on-danger-container' },
};

export default function DocumentDashboardPage() {
  const data = MOCK_DOCUMENTS_DASHBOARD;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
            Document Management &amp; Approvals
          </h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Monitor departmental submissions, multi-stage approvals, and verified sign-offs across Computer Science.
          </p>
        </div>

        <Link
          to="/chair/documents/inbox"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-btn bg-primary px-4 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
        >
          <Inbox className="size-4" aria-hidden="true" />
          <span>Review Approval Inbox ({data.inboxCount})</span>
        </Link>
      </div>

      {/* Sub-navigation */}
      <DocumentsSubNav active="dashboard" />

      {/* 4 KPI Cards */}
      <section aria-label="Document summary metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.kpis.map((kpi) => {
          const { Icon, boxClass } = KPI_ICONS[kpi.id];
          return (
            <Card key={kpi.id} as="article" className="p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
                <span className={cn('flex size-7 items-center justify-center rounded-lg', boxClass)}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2.5 text-[28px] font-semibold leading-9 tracking-[-0.25px] text-ink tabular">
                {kpi.value}
              </p>
              <p className={cn('mt-1.5 text-xs', kpi.noteClass)}>{kpi.note}</p>
            </Card>
          );
        })}
      </section>

      {/* Bottom 2-Column Layout */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,1fr)]">
        {/* Left: Recent Document Activity */}
        <Card className="overflow-hidden" aria-labelledby="recent-doc-activity-heading">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-6 py-4">
            <div>
              <h2 id="recent-doc-activity-heading" className="text-base font-semibold text-ink">
                Recent Document Activity
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Immutable audit trail of submissions, stage transitions, and decisions.
              </p>
            </div>
            <Link to="/chair/documents/directory" className="text-xs font-semibold text-primary hover:underline">
              View All Documents
            </Link>
          </div>

          <ul className="divide-y divide-line">
            {data.recentActivity.map((item) => {
              const { Icon, boxClass } = ACTIVITY_ICONS[item.tone];
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 px-6 py-4 transition-colors duration-100 hover:bg-surface-elevated/60 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <span className={cn('mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg', boxClass)}>
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <Link
                        to="/chair/documents/details"
                        className="text-[13px] font-semibold text-ink hover:text-primary hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-ink-muted tabular">{item.timestamp}</span>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Right: Approval Pipeline by Stage */}
        <Card className="self-start p-6" aria-labelledby="pipeline-stage-heading">
          <h2 id="pipeline-stage-heading" className="text-base font-semibold text-ink">
            Approval Pipeline by Stage
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            Active documents across departmental governance stages.
          </p>

          <ul className="mt-4 space-y-3">
            {data.pipelineStages.map((stage) => (
              <li
                key={stage.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface-elevated/60 px-4 py-3"
              >
                <div>
                  <p className="text-xs font-semibold text-ink">{stage.title}</p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">{stage.subtitle}</p>
                </div>
                <Badge tone={stage.tone} className="px-2.5 tabular">
                  {stage.count}
                </Badge>
              </li>
            ))}
          </ul>

          <Link
            to="/chair/documents/inbox"
            className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-btn border border-line bg-surface px-4 text-xs font-semibold text-ink transition-colors duration-100 hover:bg-surface-elevated"
          >
            <span>Open Approval Inbox</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Card>
      </div>
    </div>
  );
}

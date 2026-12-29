import { Link } from 'react-router-dom';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import DmcSubNav from '../components/DmcSubNav';
import { MOCK_DMC_WORKFLOW } from '../data/dmc.mock';

export default function DmcApprovalWorkflowPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge tone="primary">DMC Serial: UC-2026-CS-0412 · Dina Al-Mansoor</Badge>
          <h1 className="mt-2 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">DMC Approval Workflow</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Sequential sign-off required from TGM, Dean, and Chairperson before official issuance.
          </p>
        </div>
        <Link
          to="/chair/dmc/actions"
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary hover:bg-primary-hover"
        >
          Take Approval Action
        </Link>
      </div>

      <DmcSubNav active="workflow" />

      <ol className="space-y-4">
        {MOCK_DMC_WORKFLOW.map((stage) => {
          const pending = stage.status === 'Pending';
          return (
            <li key={stage.id}>
              <Card className={cn('p-5', pending ? 'border-2 border-warning/80' : 'border-success/70')}>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'flex size-7 items-center justify-center rounded-full text-xs font-semibold',
                        pending ? 'bg-warning-container text-on-warning-container' : 'bg-success-container text-on-success-container',
                      )}
                    >
                      {stage.step}
                    </span>
                    <h2 className="text-[15px] font-semibold text-ink">{stage.title}</h2>
                  </div>
                  <Badge tone={pending ? 'warning' : 'success'}>{stage.status}</Badge>
                </div>
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div><dt className="text-xs font-medium text-ink-muted">Responsible Person</dt><dd className="mt-0.5 text-xs font-semibold text-ink">{stage.person}</dd></div>
                  <div><dt className="text-xs font-medium text-ink-muted">Timestamp</dt><dd className={cn('mt-0.5 text-[13px] tabular', pending ? 'text-ink-muted' : 'text-ink')}>{stage.timestamp}</dd></div>
                  <div><dt className="text-xs font-medium text-ink-muted">Signature Indicator</dt><dd className={cn('mt-0.5 text-xs font-semibold', pending ? 'text-warning' : 'text-success')}>{stage.signature}</dd></div>
                </dl>
                <p className="mt-3 text-[13px] text-ink-muted"><strong className="text-ink">Comments:</strong> {stage.comments}</p>
              </Card>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

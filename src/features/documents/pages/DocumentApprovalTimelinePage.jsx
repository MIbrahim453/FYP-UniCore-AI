import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, FileText, Hourglass } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import DocumentsSubNav from '../components/DocumentsSubNav';

export default function DocumentApprovalTimelinePage() {
  const [stage2State, setStage2State] = useState('pending'); // 'pending' | 'approved' | 'rejected'

  const handleAction = (nextState) => {
    setStage2State(nextState);
    toast.info(
      nextState === 'approved'
        ? 'Stage 2 endorsement previewed locally'
        : 'Stage 2 rejection previewed locally',
      {
        description: 'Document workflow signing API is not connected yet — no official signature was recorded.',
      },
    );
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
            Sequential Approval Timeline
          </h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            End-to-end accountability and digital signature verification for{' '}
            <strong className="font-mono font-semibold text-ink">DOC-CS-2026-084</strong>.
          </p>
        </div>

        <Link
          to="/chair/documents/details"
          className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-btn border border-line bg-surface px-3.5 text-xs font-semibold text-ink transition-colors duration-100 hover:bg-surface-elevated"
        >
          <FileText className="size-4" aria-hidden="true" />
          <span>View Document Details</span>
        </Link>
      </div>

      {/* Sub-navigation */}
      <DocumentsSubNav active="timeline" />

      {/* 3 Sequential Stage Cards */}
      <ol className="space-y-4">
        {/* Stage 1 */}
        <li>
          <Card className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-success-container text-on-success-container">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[15px] font-semibold text-ink">
                    Stage 1 · Teaching &amp; Governance Moderation (TGM)
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Responsible Person:{' '}
                    <strong className="font-semibold text-ink">Dr. Tariq Mahmood</strong> (TGM Chair · Computer
                    Science)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="success">Approved</Badge>
                <Badge tone="primary">Signed</Badge>
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-2 pl-11 text-xs text-ink-muted sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-[540px] leading-relaxed">
                Comment: &quot;Syllabi, credit alignment, and CLO-to-PLO mappings verified against HEC computing
                standards.&quot;
              </p>
              <span className="shrink-0 tabular">Dec 11, 2026 · 09:45 UTC</span>
            </div>
          </Card>
        </li>

        {/* Stage 2 */}
        <li>
          <Card
            className={cn(
              'p-5 transition-colors duration-150',
              stage2State === 'pending' && 'border-primary',
              stage2State === 'approved' && 'border-success/70',
              stage2State === 'rejected' && 'border-danger/70',
            )}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full',
                    stage2State === 'approved'
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-warning-container text-on-warning-container',
                  )}
                >
                  {stage2State === 'approved' ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : (
                    <Clock className="size-4" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h2 className="text-[15px] font-semibold text-ink">
                    Stage 2 · Department Chairperson Review
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Responsible Person:{' '}
                    <strong className="font-semibold text-ink">Dr. Elena Rostova</strong> (Chairperson · Computer
                    Science)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {stage2State === 'pending' && (
                  <>
                    <Badge tone="warning">Pending Decision</Badge>
                    <Badge tone="neutral">Awaiting Signature</Badge>
                  </>
                )}
                {stage2State === 'approved' && (
                  <>
                    <Badge tone="success">Approved (Draft)</Badge>
                    <Badge tone="primary">Signed (Preview)</Badge>
                  </>
                )}
                {stage2State === 'rejected' && <Badge tone="danger">Rejected (Draft)</Badge>}
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-3 pl-11 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-ink-muted">
                {stage2State === 'pending'
                  ? 'Action required: Verify faculty readiness and endorse proposal for Dean ratification.'
                  : stage2State === 'approved'
                    ? 'Endorsed in local preview state. Routed to Stage 3 (Dean Final Ratification).'
                    : 'Returned to proposer in local preview state.'}
              </p>

              {stage2State === 'pending' && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAction('rejected')}
                    className="inline-flex h-8 items-center justify-center rounded-btn bg-danger-container px-3 text-xs font-semibold text-on-danger-container transition-colors duration-100 hover:opacity-90"
                  >
                    Reject with Reason
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('approved')}
                    className="inline-flex h-8 items-center justify-center rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
                  >
                    Approve &amp; Sign
                  </button>
                </div>
              )}
            </div>
          </Card>
        </li>

        {/* Stage 3 */}
        <li>
          <Card className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-ink-muted">
                  <Hourglass className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[15px] font-semibold text-ink">Stage 3 · Dean Final Ratification</h2>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Responsible Person:{' '}
                    <strong className="font-semibold text-ink">Prof. Marcus Vance</strong> (Dean · School of
                    Engineering)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={stage2State === 'approved' ? 'warning' : 'neutral'}>
                  {stage2State === 'approved' ? 'Pending Decision' : 'Queued'}
                </Badge>
                <Badge tone="neutral">Not Signed</Badge>
              </div>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 pl-11 text-xs text-ink-muted">
              <p>
                {stage2State === 'approved'
                  ? 'Routed to Dean queue in local preview.'
                  : 'Awaiting completion of Stage 2 (Chairperson) before routing.'}
              </p>
              <span>—</span>
            </div>
          </Card>
        </li>
      </ol>
    </div>
  );
}

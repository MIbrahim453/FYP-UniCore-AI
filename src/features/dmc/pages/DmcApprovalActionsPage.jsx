import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import DmcSubNav from '../components/DmcSubNav';
import { MOCK_DMC_HISTORY } from '../data/dmc.mock';

export default function DmcApprovalActionsPage() {
  const [comment, setComment] = useState('');
  const commentId = useId();

  const handleApprove = () => {
    toast.info('DMC approval validated locally', {
      description: 'DMC signing API is not connected yet — no signature was recorded.',
    });
  };

  const handleReject = () => {
    if (!comment.trim()) {
      toast.error('A rejection reason is required.');
      return;
    }
    toast.info('Rejection validated locally', {
      description: 'DMC approval API is not connected yet — no status was changed.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">DMC Approval Actions</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Preview the document, approve or reject with a reason, and inspect the complete audit history.
        </p>
      </div>

      <DmcSubNav active="actions" />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <Card className="self-start p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">Dina Al-Mansoor (CS-2023-002)</h2>
              <p className="mt-0.5 text-xs text-ink-muted">BS Computer Science · Fall 2026 · GPA 3.72</p>
            </div>
            <Link
              to="/chair/dmc/preview"
              className="inline-flex h-8 items-center gap-1.5 rounded-btn border border-line bg-surface-elevated px-3 text-xs font-semibold text-ink hover:bg-surface"
            >
              <FileText className="size-4" aria-hidden="true" />
              Preview Document
            </Link>
          </div>

          <label htmlFor={commentId} className="mt-4 mb-1.5 block text-xs font-semibold text-ink">
            Approval Comment / Rejection Reason
          </label>
          <textarea
            id={commentId}
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter approval note or specific reason if rejecting..."
            className="w-full rounded-btn border border-line bg-surface-elevated p-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button onClick={handleApprove}>Approve &amp; Sign DMC</Button>
            <button
              type="button"
              onClick={handleReject}
              className="inline-flex h-9 items-center justify-center rounded-btn bg-danger px-6 text-[13px] font-semibold text-white hover:opacity-90"
            >
              Reject with Reason
            </button>
          </div>
        </Card>

        <Card className="self-start p-6">
          <h2 className="text-[15px] font-semibold text-ink">Approval History</h2>
          <ul className="mt-4 space-y-3">
            {MOCK_DMC_HISTORY.map((h) => (
              <li key={h.id} className="rounded-lg border border-line bg-surface-elevated/70 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-ink">{h.who}</p>
                  <Badge tone="success">Approved</Badge>
                </div>
                <p className="mt-1 text-[13px] text-ink-muted tabular">{h.detail}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

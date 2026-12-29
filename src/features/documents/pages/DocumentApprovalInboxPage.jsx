import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import DocumentsSubNav from '../components/DocumentsSubNav';
import { INBOX_PRIORITY_TONES, MOCK_APPROVAL_INBOX } from '../data/documents.mock';

export default function DocumentApprovalInboxPage() {
  const [decisions, setDecisions] = useState({});

  const pendingCount = MOCK_APPROVAL_INBOX.filter((item) => !decisions[item.id]).length;

  const handleDecision = (item, decision) => {
    setDecisions((prev) => ({ ...prev, [item.id]: decision }));
    toast.info(`${decision === 'approved' ? 'Approved' : 'Rejected'}: ${item.title}`, {
      description: 'Updated in local inbox state only — document approval API is not connected yet.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Approval Inbox</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Pending departmental requests requiring your Chairperson review, signature, or return decision.
          </p>
        </div>

        <Badge tone={pendingCount > 0 ? 'warning' : 'success'} className="px-3 py-1.5 text-xs tabular">
          {pendingCount} Pending Request{pendingCount === 1 ? '' : 's'}
        </Badge>
      </div>

      {/* Sub-navigation */}
      <DocumentsSubNav active="inbox" />

      {/* Inbox Table Card */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
              <tr>
                <th scope="col" className="w-[330px] px-6 py-3 font-semibold">Pending Request</th>
                <th scope="col" className="px-4 py-3 font-semibold">Priority</th>
                <th scope="col" className="px-4 py-3 font-semibold">Submission Date</th>
                <th scope="col" className="px-4 py-3 font-semibold">Approval Stage</th>
                <th scope="col" className="px-6 py-3 text-right font-semibold">Review Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {MOCK_APPROVAL_INBOX.map((item) => {
                const decision = decisions[item.id];
                return (
                  <tr key={item.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-4">
                      <Link
                        to="/chair/documents/details"
                        className="font-semibold text-ink hover:text-primary hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted">{item.subtext}</p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone={INBOX_PRIORITY_TONES[item.priority] ?? 'neutral'}>{item.priority}</Badge>
                    </td>
                    <td className="px-4 py-4 text-ink tabular">{item.date}</td>
                    <td className="px-4 py-4 text-ink">{item.stage}</td>
                    <td className="px-6 py-4 text-right">
                      {decision ? (
                        <Badge tone={decision === 'approved' ? 'success' : 'danger'}>
                          {decision === 'approved' ? 'Approved (Draft)' : 'Rejected (Draft)'}
                        </Badge>
                      ) : (
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to="/chair/documents/details"
                            className="inline-flex h-7 items-center rounded-btn border border-line bg-surface px-2.5 text-xs font-semibold text-ink transition-colors duration-100 hover:bg-surface-elevated"
                          >
                            Inspect
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDecision(item, 'approved')}
                            className="inline-flex h-7 items-center rounded-btn bg-primary px-2.5 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDecision(item, 'rejected')}
                            className="inline-flex h-7 items-center rounded-btn bg-danger-container px-2.5 text-xs font-semibold text-on-danger-container transition-colors duration-100 hover:opacity-90"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

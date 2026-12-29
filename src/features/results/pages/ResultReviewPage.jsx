import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import ResultsSubNav from '../components/ResultsSubNav';
import { MOCK_REVIEW_HISTORY, MOCK_REVIEW_QUEUE } from '../data/results.mock';

export default function ResultReviewPage() {
  const [queue, setQueue] = useState(MOCK_REVIEW_QUEUE);
  const [comment, setComment] = useState('');
  const commentId = useId();

  const updateStatus = (id, status, tone, message) => {
    setQueue((prev) => prev.map((row) => (row.id === id ? { ...row, status, tone } : row)));
    toast.info(message, { description: 'Updated in local state only — results API is not connected yet.' });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Result Review &amp; Approval</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Review submitted course results according to assigned departmental responsibilities.
        </p>
      </div>

      <ResultsSubNav active="review" />

      <div className="flex items-start gap-2.5 rounded-card border border-primary/30 bg-primary-container/40 px-4 py-3 text-[13px] text-ink">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <p>
          <strong>Authority Scope (Chairperson):</strong> You may endorse or return submitted department results.
          Final result publication is restricted to the Dean &amp; Controller of Examinations.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.9fr)_minmax(300px,1fr)]">
        <Card className="self-start overflow-hidden" aria-labelledby="review-queue-title">
          <div className="border-b border-line px-6 py-4">
            <h2 id="review-queue-title" className="text-base font-semibold text-ink">Submitted Results Queue</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">Course &amp; Exam</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Submitted By</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Review Status</th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {queue.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{row.course}</td>
                    <td className="px-4 py-3.5 text-ink">{row.by}</td>
                    <td className="px-4 py-3.5">
                      <Badge tone={row.tone}>{row.status}</Badge>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      {row.status === 'Pending Chair Review' && (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => updateStatus(row.id, 'Forwarded to Dean', 'primary', `Endorsed ${row.course}`)}
                            className="inline-flex h-7 items-center rounded-btn bg-primary px-2.5 text-xs font-semibold text-on-primary hover:bg-primary-hover"
                          >
                            Endorse
                          </button>
                          <button
                            type="button"
                            onClick={() => updateStatus(row.id, 'Returned to Lecturer', 'danger', `Returned ${row.course}`)}
                            className="inline-flex h-7 items-center rounded-btn border border-line bg-surface px-2.5 text-xs font-medium text-ink hover:bg-surface-elevated"
                          >
                            Return
                          </button>
                        </div>
                      )}
                      {row.status === 'Forwarded to Dean' && (
                        <span className="text-xs font-medium text-ink-muted">Awaiting Dean Sign-off</span>
                      )}
                      {row.status === 'Returned to Lecturer' && (
                        <span className="text-xs font-medium text-ink-muted">Awaiting Resubmission</span>
                      )}
                      {row.status === 'Published' && (
                        <Link to="/chair/results/student" className="text-xs font-semibold text-primary hover:underline">
                          View Results
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="self-start p-6">
          <h2 className="text-base font-semibold text-ink">Comments &amp; History</h2>
          <ul className="mt-4 space-y-3">
            {MOCK_REVIEW_HISTORY.map((item) => (
              <li key={item.id} className="rounded-lg border border-line bg-surface-elevated/70 p-3.5">
                <p className="text-xs font-semibold text-ink">{item.author}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.text}</p>
              </li>
            ))}
          </ul>
          <label htmlFor={commentId} className="mt-5 mb-1.5 block text-xs font-semibold text-ink">
            Add Review Comment
          </label>
          <textarea
            id={commentId}
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter moderation note..."
            className="w-full rounded-btn border border-line bg-surface-elevated p-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </Card>
      </div>
    </div>
  );
}

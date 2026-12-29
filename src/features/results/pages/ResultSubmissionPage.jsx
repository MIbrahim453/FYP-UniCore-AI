import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import ResultsSubNav from '../components/ResultsSubNav';

const SUMMARY = [
  { label: 'Course', value: 'CS-204 · Data Structures' },
  { label: 'Graded', value: '41 / 42 Students' },
  { label: 'Instructor', value: 'Prof. Nadia Vance' },
  { label: 'Target Queue', value: 'Department Review' },
];

export default function ResultSubmissionPage() {
  const handleConfirm = () => {
    toast.warning('1 incomplete record remains', {
      description:
        'Resolve the empty mark for CS-2024-011 first. Result submission API is not connected yet — nothing was forwarded.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Result Submission</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Verify completeness and resolve validation warnings before forwarding marks for review.
        </p>
      </div>

      <ResultsSubNav active="submission" />

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
          <h2 className="text-[15px] font-semibold text-ink">Submission Summary</h2>
          <Badge tone="warning">1 Incomplete Record</Badge>
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUMMARY.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium text-ink-muted">{item.label}</dt>
              <dd className="mt-1 text-[13px] font-semibold text-ink tabular">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card className="border-warning/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold text-ink">Validation Warnings &amp; Incomplete Marks</h2>
          <Link to="/chair/results" className="text-xs font-semibold text-primary hover:underline">
            Edit in Marks Entry
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[600px] text-left text-[13px]">
            <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-semibold">Roll Number</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Student Name</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Issue</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Resolution</th>
              </tr>
            </thead>
            <tbody className="border-t border-line">
              <tr>
                <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">CS-2024-011</td>
                <td className="px-4 py-3 font-semibold text-ink">Dina Al-Mansoor</td>
                <td className="px-4 py-3 text-ink">Marks field is empty</td>
                <td className="px-4 py-3">
                  <Badge tone="warning">Enter marks or mark Absent</Badge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 rounded-lg border border-line bg-surface-elevated/70 px-3.5 py-3 text-xs leading-relaxed text-ink-muted">
          Submitting forwards the result batch to the <strong className="text-ink">Result Review Queue</strong>.
          Results are never published directly without authorized Dean / Controller sign-off.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <Link
            to="/chair/results/summary"
            className="inline-flex h-9 items-center justify-center rounded-btn border border-line bg-surface px-4 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
          >
            Back to Summary
          </Link>
          <Button onClick={handleConfirm}>Confirm Submission for Review</Button>
        </div>
      </Card>
    </div>
  );
}

import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileCheck, SearchX } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import DmcSubNav from '../components/DmcSubNav';
import { DMC_GENERATION_TONES, MOCK_DMC_DIRECTORY } from '../data/dmc.mock';

const SEMESTERS = ['Sem 5 (Fall 2026)', 'Sem 7 (Fall 2026)'];
const STATUSES = ['Pending Chairperson', 'Pending Dean', 'Approved', 'Rejected'];
const linkClass = 'text-xs font-semibold text-primary hover:underline';

export default function DmcDirectoryPage() {
  const [search, setSearch] = useState('');
  const [semester, setSemester] = useState('all');
  const [status, setStatus] = useState('all');
  const searchId = useId();
  const pendingCount = MOCK_DMC_DIRECTORY.filter((r) => r.approval.startsWith('Pending')).length;

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MOCK_DMC_DIRECTORY.filter((r) => {
      if (semester !== 'all' && r.semester !== semester) return false;
      if (status !== 'all' && r.approval !== status) return false;
      return !q || r.name.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q);
    });
  }, [search, semester, status]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">DMC Directory</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Track Detailed Marks Certificate generation and multi-stage approval status across Computer Science.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus('Pending Chairperson')}
          className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary hover:bg-primary-hover"
        >
          <FileCheck className="size-4" aria-hidden="true" />
          Pending Approvals ({pendingCount})
        </button>
      </div>

      <DmcSubNav active="directory" />

      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label htmlFor={searchId} className="sr-only">Search student name or roll number</label>
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student name or roll no..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>
          <FilterSelect label="Filter by semester" value={semester} onChange={setSemester} options={SEMESTERS} placeholder="All Semesters" className="w-full" />
          <FilterSelect label="Filter by approval status" value={status} onChange={setStatus} options={STATUSES} placeholder="All Approval Statuses" className="w-full" />
        </div>
      </Card>

      <Card className="overflow-hidden">
        {rows.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No DMC records match your filters"
            description="Adjust your search or filter selections."
            action={<Button variant="secondary" onClick={() => { setSearch(''); setSemester('all'); setStatus('all'); }}>Reset filters</Button>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">Student Name</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Roll Number</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Program</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Semester</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Generation Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Approval Status</th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {rows.map((r) => (
                  <tr key={r.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{r.name}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{r.rollNo}</td>
                    <td className="px-4 py-3.5 text-ink">{r.program}</td>
                    <td className="px-4 py-3.5 text-ink">{r.semester}</td>
                    <td className="px-4 py-3.5"><Badge tone={DMC_GENERATION_TONES[r.generation]}>{r.generation}</Badge></td>
                    <td className="px-4 py-3.5"><Badge tone={r.approvalTone}>{r.approval}</Badge></td>
                    <td className="px-6 py-3.5 text-right">
                      {r.action === 'review' && (
                        <div className="flex items-center justify-end gap-3">
                          <Link to="/chair/dmc/preview" className={linkClass}>Preview</Link>
                          <Link to="/chair/dmc/actions" className="text-xs font-semibold text-ink hover:underline">Review</Link>
                        </div>
                      )}
                      {r.action === 'final' && (
                        <Link to="/chair/dmc/final" className={linkClass}>Final DMC</Link>
                      )}
                      {r.action === 'workflow' && <Link to="/chair/dmc/workflow" className={linkClass}>Workflow</Link>}
                      {r.action === 'reason' && (
                        <button type="button" className={linkClass} onClick={() => toast.error(`Rejected: ${r.name}`, { description: 'Attendance hold (68.0%) — DMC cannot be issued until resolved.' })}>View Reason</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

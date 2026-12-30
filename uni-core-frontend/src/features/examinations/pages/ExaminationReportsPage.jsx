import { useId, useMemo, useState } from 'react';
import { Download, SearchX } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import ExaminationSubNav from '../components/ExaminationSubNav';
import { MOCK_EXAM_REPORTS } from '../data/examinations.mock';

const SUBMISSION_STATUSES = ['Published', 'In Progress', 'Pending'];
const EXAM_TYPES = ['Midterm', 'Lab Evaluation', 'Final'];

export default function ExaminationReportsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const searchId = useId();

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_EXAM_REPORTS.filter((row) => {
      if (statusFilter !== 'all' && row.status !== statusFilter) return false;
      if (typeFilter !== 'all' && row.examType !== typeFilter) return false;
      if (!query) return true;
      return row.courseExam.toLowerCase().includes(query) || row.lecturer.toLowerCase().includes(query);
    });
  }, [search, statusFilter, typeFilter]);

  const handleDownload = () => {
    const header = 'Course & Exam,Lecturer,Mean Score,Pass Rate,Marks Completion,Submission Status';
    const rows = filteredReports.map(
      (r) =>
        `"${r.courseExam}","${r.lecturer}","${r.meanScore}","${r.passRate}","${r.marksCompletion}","${r.status}"`,
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'examination-summary-fall-2026.csv';
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Examination summary exported (mock CSV).');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Examination Reports</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Course-wise examination performance, marks completion, and result submission tracking.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-btn bg-navy px-4 text-[13px] font-semibold text-white transition-colors duration-100 hover:bg-navy/90 dark:bg-primary dark:text-on-primary dark:hover:bg-primary-hover"
        >
          <Download className="size-4" aria-hidden="true" />
          <span>Download Summary</span>
        </button>
      </div>

      {/* Sub-navigation */}
      <ExaminationSubNav active="reports" />

      {/* Filter Bar Card */}
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label htmlFor={searchId} className="sr-only">
              Search course or lecturer
            </label>
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search course or lecturer..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>

          <FilterSelect
            label="Filter by submission status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={SUBMISSION_STATUSES}
            placeholder="All Submission Statuses"
            className="w-full"
          />

          <FilterSelect
            label="Filter by examination type"
            value={typeFilter}
            onChange={setTypeFilter}
            options={EXAM_TYPES}
            placeholder="All Examination Types"
            className="w-full"
          />
        </div>
      </Card>

      {/* Reports Table Card */}
      <Card className="overflow-hidden">
        {filteredReports.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No examination reports match your filters"
            description="Adjust your search query or filter selections."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('all');
                  setTypeFilter('all');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Course &amp; Exam
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Lecturer
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Mean Score
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Pass Rate
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Marks Completion
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Submission Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredReports.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">{row.courseExam}</td>
                    <td className="px-4 py-3.5 text-ink">{row.lecturer}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{row.meanScore}</td>
                    <td
                      className={cn(
                        'px-4 py-3.5 font-semibold tabular',
                        row.passRate === '—' ? 'text-ink-muted' : 'text-success',
                      )}
                    >
                      {row.passRate}
                    </td>
                    <td
                      className={cn(
                        'px-4 py-3.5 font-semibold tabular',
                        row.completionTone === 'warning'
                          ? 'text-warning'
                          : row.completionTone === 'danger'
                            ? 'text-danger'
                            : 'text-ink',
                      )}
                    >
                      {row.marksCompletion}
                    </td>
                    <td className="px-6 py-3.5">
                      <Badge tone={row.statusTone}>{row.status}</Badge>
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

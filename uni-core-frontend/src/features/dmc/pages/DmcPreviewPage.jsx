import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import { cn } from '../../../utils/cn';
import DmcSubNav from '../components/DmcSubNav';
import { MOCK_DMC_DOCUMENT } from '../data/dmc.mock';

export default function DmcPreviewPage() {
  const doc = MOCK_DMC_DOCUMENT;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">DMC Preview</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Pre-approval Detailed Marks Certificate inspection for Dina Al-Mansoor (CS-2023-002).
          </p>
        </div>
        <Link
          to="/chair/dmc/workflow"
          className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary hover:bg-primary-hover"
        >
          Proceed to Approval
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <DmcSubNav active="preview" />

      <article className="rounded-card border-2 border-navy bg-surface p-5 sm:p-8 dark:border-line">
        <header className="flex flex-col gap-3 border-b-2 border-navy pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-line">
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-ink">UNICORE UNIVERSITY</h2>
              <p className="text-xs font-medium text-ink-muted">
                Office of the Controller of Examinations · Detailed Marks Certificate (Draft Preview)
              </p>
            </div>
          </div>
          <div className="sm:text-right">
            <Badge tone="warning">Pending Chairperson Signature</Badge>
            <p className="mt-1 text-xs text-ink-muted tabular">DMC Serial: {doc.serial}</p>
          </div>
        </header>

        <dl className="mt-6 grid gap-4 rounded-lg border border-line bg-surface-elevated/60 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {doc.student.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-medium text-ink-muted">{f.label}</dt>
              <dd className="mt-0.5 text-xs font-semibold text-ink tabular">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[600px] text-left text-[13px]">
            <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-semibold">Course Code</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Course Name</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Credit Hours</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Obtained Marks</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line">
              {doc.courses.map((c) => (
                <tr key={c.code}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">{c.code}</td>
                  <td className="px-4 py-3 text-ink">{c.name}</td>
                  <td className="px-4 py-3 text-ink tabular">{c.credits}</td>
                  <td className="px-4 py-3 text-ink tabular">{c.marks}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{c.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="mt-6 grid gap-4 rounded-lg border border-line bg-surface-elevated/60 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div><dt className="text-xs font-medium text-ink-muted">Total Credits</dt><dd className="mt-1 text-lg font-semibold text-ink tabular">{doc.totals.credits}</dd></div>
          <div><dt className="text-xs font-medium text-ink-muted">Semester GPA</dt><dd className="mt-1 text-lg font-semibold text-primary tabular">{doc.totals.gpa}</dd></div>
          <div><dt className="text-xs font-medium text-ink-muted">Cumulative CGPA</dt><dd className="mt-1 text-lg font-semibold text-ink tabular">{doc.totals.cgpa}</dd></div>
          <div><dt className="text-xs font-medium text-ink-muted">Academic Standing</dt><dd className="mt-1 text-xs font-semibold text-success">{doc.totals.standing}</dd></div>
        </dl>

        <div className="mt-6 grid gap-4 border-t border-line pt-6 md:grid-cols-3">
          {doc.signatures.map((s) => (
            <div key={s.id} className={cn('rounded-lg border p-3.5', s.pending ? 'border-warning/70' : 'border-line')}>
              <p className="text-xs font-medium text-ink-muted">{s.step}</p>
              <p className="mt-1 text-xs font-semibold text-ink">{s.person}</p>
              <div className="mt-1.5"><Badge tone={s.tone}>{s.status}</Badge></div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}

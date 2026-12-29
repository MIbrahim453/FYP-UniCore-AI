import { Download, GraduationCap, Printer } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import DmcSubNav from '../components/DmcSubNav';
import { MOCK_FINAL_DMC } from '../data/dmc.mock';

export default function FinalDmcPage() {
  const doc = MOCK_FINAL_DMC;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    toast.info(`Download preview for ${doc.serialNo}`, {
      description: 'Official PDF certificate generation API is not connected yet — no signed PDF was downloaded.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Final Official DMC</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            All required approvals verified for {doc.studentName} ({doc.rollNo}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" size="sm" onClick={handlePrint}>
            <Printer className="size-4" aria-hidden="true" />
            <span>Print Official Copy</span>
          </Button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn bg-navy px-3.5 text-xs font-semibold text-white transition-colors duration-100 hover:bg-navy/90 dark:bg-primary dark:text-on-primary dark:hover:bg-primary-hover"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download Verified DMC</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <DmcSubNav active="final" />

      {/* Certified DMC Card */}
      <article className="rounded-card border-2 border-navy bg-surface p-5 sm:p-8 dark:border-line">
        <header className="flex flex-col gap-3 border-b-2 border-navy pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-line">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-ink">UNICORE UNIVERSITY — OFFICIAL DMC</h2>
              <p className="text-xs font-medium text-ink-muted">{doc.subtitle}</p>
            </div>
          </div>

          <div className="sm:text-right">
            <Badge tone="success">Certified &amp; Approved</Badge>
          </div>
        </header>

        {/* Summary Metrics */}
        <dl className="mt-6 grid gap-4 rounded-lg border border-line bg-surface-elevated/60 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-ink-muted">Credits Earned</dt>
            <dd className="mt-1 text-lg font-semibold text-ink tabular">{doc.creditsEarned}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Semester GPA</dt>
            <dd className="mt-1 text-lg font-semibold text-primary tabular">{doc.semesterGpa}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Cumulative CGPA</dt>
            <dd className="mt-1 text-lg font-semibold text-ink tabular">{doc.cumulativeCgpa}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Serial No.</dt>
            <dd className="mt-1.5 font-mono text-xs font-semibold text-ink tabular">{doc.serialNo}</dd>
          </div>
        </dl>

        {/* Verified Approval Audit Trail */}
        <section className="mt-6" aria-labelledby="verified-audit-trail-heading">
          <h3 id="verified-audit-trail-heading" className="text-[15px] font-semibold text-ink">
            Verified Approval Audit Trail
          </h3>

          <div className="mt-3 overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Stage</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Authorized Official</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Timestamp</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">Signature Seal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line">
                {doc.auditTrail.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-3 font-semibold text-ink">{row.stage}</td>
                    <td className="px-4 py-3 text-ink">{row.official}</td>
                    <td className="px-4 py-3 text-ink tabular">{row.timestamp}</td>
                    <td className="px-4 py-3">
                      <Badge tone="success" className="tabular">{row.seal}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>
    </div>
  );
}

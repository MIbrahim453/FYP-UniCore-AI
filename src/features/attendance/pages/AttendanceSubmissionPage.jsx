import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import AttendanceSubNav from '../components/AttendanceSubNav';
import { MOCK_SUBMISSION_SUMMARY } from '../data/attendance.mock';

export default function AttendanceSubmissionPage() {
  const [previewLocked, setPreviewLocked] = useState(false);
  const summary = MOCK_SUBMISSION_SUMMARY;

  const presentPct = ((summary.present / summary.enrolled) * 100).toFixed(1);
  const absentPct = ((summary.absent / summary.enrolled) * 100).toFixed(1);
  const latePct = ((summary.late / summary.enrolled) * 100).toFixed(1);

  const checks = [
    {
      id: 'all-assigned',
      text: `All ${summary.enrolled} enrolled students have an assigned attendance status (${summary.present} Present, ${summary.absent} Absent, ${summary.late} Late)`,
    },
    {
      id: 'active-session',
      text: `Class date (${summary.dateShort}) falls within active Fall 2026 academic session`,
    },
    {
      id: 'no-duplicate',
      text: `No duplicate attendance submission exists for ${summary.courseCode} (${summary.sectionCode}) on this date`,
    },
  ];

  const handleSubmit = () => {
    setPreviewLocked(true);
    toast.info('Attendance submission previewed locally', {
      description: 'Backend attendance submission API is not connected yet — no institutional record was persisted.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Attendance Submission</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Verify attendance counts and validation checks before locking the session record.
        </p>
      </div>

      {/* Sub-navigation */}
      <AttendanceSubNav active="submission" />

      {/* Session Summary Card */}
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
          <h2 className="text-[15px] font-semibold text-ink">Session Summary</h2>
          <Badge tone={previewLocked ? 'success' : 'warning'}>
            {previewLocked ? 'Preview Locked' : 'Ready to Submit'}
          </Badge>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-ink-muted">Course</dt>
            <dd className="mt-1 text-[13px] font-semibold text-ink">{summary.course}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Section</dt>
            <dd className="mt-1 text-[13px] font-semibold text-ink">{summary.section}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Class Date</dt>
            <dd className="mt-1 text-[13px] font-semibold text-ink tabular">{summary.classDate}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Lecturer</dt>
            <dd className="mt-1 text-[13px] font-semibold text-ink">{summary.lecturer}</dd>
          </div>
        </dl>
      </Card>

      {/* 3 Metric Cards */}
      <section aria-label="Attendance count breakdown" className="grid gap-4 md:grid-cols-3">
        <Card as="article" className="border-success/60 p-5">
          <p className="text-xs font-medium text-ink-muted">Present Count</p>
          <p className="mt-1.5 text-[28px] font-semibold leading-9 tracking-[-0.25px] text-success tabular">
            {summary.present}
          </p>
          <p className="mt-1 text-xs text-ink-muted tabular">{presentPct}% of enrolled</p>
        </Card>

        <Card as="article" className="border-danger/60 p-5">
          <p className="text-xs font-medium text-ink-muted">Absent Count</p>
          <p className="mt-1.5 text-[28px] font-semibold leading-9 tracking-[-0.25px] text-danger tabular">
            {summary.absent}
          </p>
          <p className="mt-1 text-xs text-ink-muted tabular">{absentPct}% of enrolled</p>
        </Card>

        <Card as="article" className="border-warning/60 p-5">
          <p className="text-xs font-medium text-ink-muted">Late Count</p>
          <p className="mt-1.5 text-[28px] font-semibold leading-9 tracking-[-0.25px] text-warning tabular">
            {summary.late}
          </p>
          <p className="mt-1 text-xs text-ink-muted tabular">{latePct}% of enrolled</p>
        </Card>
      </section>

      {/* Pre-Submission Validation Card */}
      <Card className="p-6" aria-labelledby="validation-heading">
        <h2 id="validation-heading" className="text-[15px] font-semibold text-ink">
          Pre-Submission Validation
        </h2>

        <ul className="mt-4 divide-y divide-line border-b border-line">
          {checks.map((check) => (
            <li key={check.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="flex items-start gap-2.5 text-[13px] text-ink">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                <span>{check.text}</span>
              </div>
              <Badge tone="success">Verified</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/chair/attendance/course"
            className="inline-flex h-9 items-center justify-center rounded-btn border border-line bg-surface px-4 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
          >
            Back to Roster
          </Link>

          <Button onClick={handleSubmit} disabled={previewLocked}>
            {previewLocked ? 'Attendance Previewed' : 'Submit Attendance'}
          </Button>
        </div>
      </Card>
    </div>
  );
}

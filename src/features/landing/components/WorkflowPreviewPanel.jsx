import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CircleCheck,
  CircleX,
  ClipboardCheck,
  Clock,
  Info,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserCog,
} from 'lucide-react';

const SAMPLE_COURSES = [
  { code: 'CS-301', title: 'Data Structures & Algorithms', credits: '3 cr', sections: '2 sections' },
  { code: 'CS-308', title: 'Operating Systems', credits: '3 cr', sections: '1 section' },
  { code: 'CS-412', title: 'Machine Learning Foundations', credits: '3 cr', sections: '1 section' },
];

const HARD_CONSTRAINTS = [
  { label: 'Lecturer availability (Morning shift)', status: 'pass', detail: 'Available Mon–Thu' },
  { label: 'Approved teaching shift', status: 'pass', detail: 'Matches session policy' },
  { label: 'Remaining course capacity', status: 'pass', detail: '2 of 4 courses assigned' },
  { label: 'Overlapping class commitment', status: 'fail', detail: 'Conflict on Tue 10:00 — excluded' },
];

const RANKED_CANDIDATES = [
  {
    rank: '#1',
    role: 'Associate Professor · Systems',
    load: '2 / 4 courses',
    reasons: ['Matches core Operating Systems specialization', 'Balanced departmental workload'],
  },
  {
    rank: '#2',
    role: 'Assistant Professor · Distributed Computing',
    load: '3 / 4 courses',
    reasons: ['Qualified subject area and prior course delivery', 'Within approved credit ceiling'],
  },
];

function Step01Preview() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-line bg-surface-elevated p-3.5">
          <p className="text-xs font-medium text-ink-muted">Academic session</p>
          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink tabular">
            <CalendarDays className="size-4 text-primary" aria-hidden="true" />
            Fall 2026
          </p>
        </div>
        <div className="rounded-lg border border-line bg-surface-elevated p-3.5">
          <p className="text-xs font-medium text-ink-muted">Department context</p>
          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
            <BookOpen className="size-4 text-primary" aria-hidden="true" />
            Department of Computer Science
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-line">
        <div className="flex items-center justify-between border-b border-line bg-surface-elevated px-4 py-2.5">
          <span className="text-xs font-semibold text-ink">Courses queued for allocation</span>
          <span className="text-xs font-medium text-ink-muted tabular">3 courses selected</span>
        </div>
        <ul className="divide-y divide-line bg-surface">
          {SAMPLE_COURSES.map((course) => (
            <li key={course.code} className="flex items-start justify-between gap-3 px-4 py-3 sm:items-center">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">
                  <span className="mr-2 font-medium text-primary tabular">{course.code}</span>
                  {course.title}
                </p>
                <p className="text-xs text-ink-muted tabular">{course.sections}</p>
              </div>
              <span className="shrink-0 rounded-sm bg-primary-container px-2 py-0.5 text-xs font-semibold text-on-primary-container tabular">
                {course.credits}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Step02Preview() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="flex items-center justify-between border-b border-line bg-surface-elevated px-4 py-2.5">
          <span className="flex items-center gap-2 text-xs font-semibold text-ink">
            <Lock className="size-3.5 text-primary" aria-hidden="true" />
            Hard eligibility constraints
          </span>
          <span className="rounded-sm bg-warning-container px-2 py-0.5 text-xs font-semibold text-on-warning-container">
            Mandatory gate
          </span>
        </div>
        <ul className="divide-y divide-line bg-surface">
          {HARD_CONSTRAINTS.map((item) => {
            const passed = item.status === 'pass';
            return (
              <li key={item.label} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{item.label}</p>
                  <p className="text-xs text-ink-muted tabular">{item.detail}</p>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-sm px-2 py-0.5 text-xs font-semibold ${
                    passed
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-danger-container text-on-danger-container'
                  }`}
                >
                  {passed ? (
                    <CircleCheck className="size-3.5" aria-hidden="true" />
                  ) : (
                    <CircleX className="size-3.5" aria-hidden="true" />
                  )}
                  {passed ? 'Pass' : 'Fail'}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex items-start gap-2.5 rounded-lg border border-line bg-surface-elevated p-3.5 text-xs leading-5 text-ink-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
        <span>
          Hard constraints are evaluated before ranking preferences (subject expertise, workload balance). Any lecturer
          failing a mandatory constraint is excluded from eligible candidates.
        </span>
      </div>
    </div>
  );
}

function Step03Preview() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-ai/35 bg-ai-container px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-on-ai-container">
          <Sparkles className="size-4" aria-hidden="true" />
          Advisory AI candidate ranking · CS-308 Operating Systems
        </div>
        <span className="rounded-sm bg-surface px-2 py-0.5 text-[11px] font-semibold text-on-ai-container">
          Advisory only
        </span>
      </div>

      <ul className="space-y-3">
        {RANKED_CANDIDATES.map((candidate) => (
          <li key={candidate.rank} className="rounded-lg border border-line bg-surface-elevated p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-sm bg-ai-container text-xs font-bold text-on-ai-container tabular">
                  {candidate.rank}
                </span>
                <p className="text-sm font-semibold text-ink">{candidate.role}</p>
              </div>
              <span className="rounded-sm border border-line bg-surface px-2 py-0.5 text-xs font-medium text-ink-muted tabular">
                Load: {candidate.load}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
              {candidate.reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2 text-[13px] text-ink-muted">
                  <CircleCheck className="mt-0.5 size-3.5 shrink-0 text-ai" aria-hidden="true" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Step04Preview() {
  const [decisionMode, setDecisionMode] = useState('accept');

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-line bg-surface-elevated p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-ink-muted">Proposed assignment</p>
            <p className="mt-0.5 text-sm font-semibold text-ink">
              CS-308 Operating Systems → Candidate #1 (Associate Professor · Systems)
            </p>
          </div>
          <span className="rounded-sm bg-warning-container px-2 py-0.5 text-xs font-semibold text-on-warning-container">
            Pending review
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => setDecisionMode('accept')}
            className={`inline-flex items-center gap-2 rounded-btn px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
              decisionMode === 'accept'
                ? 'bg-primary text-on-primary'
                : 'border border-line bg-surface text-ink hover:bg-surface-elevated'
            }`}
          >
            <UserCheck className="size-3.5" aria-hidden="true" />
            Accept recommendation
          </button>
          <button
            type="button"
            onClick={() => setDecisionMode('manual')}
            className={`inline-flex items-center gap-2 rounded-btn px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
              decisionMode === 'manual'
                ? 'bg-secondary text-on-secondary'
                : 'border border-line bg-surface text-ink hover:bg-surface-elevated'
            }`}
          >
            <UserCog className="size-3.5" aria-hidden="true" />
            Manual assign
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-surface p-4 text-[13px] leading-5 text-ink-muted">
        {decisionMode === 'accept' ? (
          <p>
            <strong className="font-semibold text-ink">Accept recommendation selected:</strong> The chairperson reviews
            the ranked rationale and proceeds to conflict validation before confirming the assignment.
          </p>
        ) : (
          <p>
            <strong className="font-semibold text-ink">Manual override selected:</strong> The chairperson selects any
            other eligible lecturer from the verified department roster; mandatory constraints still apply.
          </p>
        )}
      </div>
    </div>
  );
}

function Step05Preview() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 rounded-lg border border-line bg-success-container px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-on-success-container">
          <CircleCheck className="size-4" aria-hidden="true" />
          Validation passed — no schedule or capacity conflicts detected
        </div>
        <span className="self-start rounded-sm bg-surface px-2 py-0.5 text-[11px] font-semibold text-on-success-container sm:self-auto">
          Confirmed
        </span>
      </div>

      <dl className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-ink-muted">Status</dt>
          <dd className="inline-flex items-center gap-1.5 font-semibold text-ink">
            <ShieldCheck className="size-4 text-success" aria-hidden="true" />
            Confirmed allocation
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-ink-muted">Approver role</dt>
          <dd className="font-semibold text-ink">Department Chairperson</dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-ink-muted">Recorded timestamp</dt>
          <dd className="inline-flex items-center gap-1.5 font-medium text-ink tabular">
            <Clock className="size-3.5 text-ink-muted" aria-hidden="true" />
            Dec 14, 2026 · 14:20
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-ink-muted">Audit remarks</dt>
          <dd className="text-right text-[13px] text-ink-muted">
            <ClipboardCheck className="mr-1 inline size-3.5 text-primary" aria-hidden="true" />
            Advisory recommendation reviewed and confirmed
          </dd>
        </div>
      </dl>
    </div>
  );
}

const PREVIEW_COMPONENTS = [Step01Preview, Step02Preview, Step03Preview, Step04Preview, Step05Preview];

export default function WorkflowPreviewPanel({ step, stepIndex, totalSteps, onSelectStep }) {
  const PreviewBody = PREVIEW_COMPONENTS[stepIndex] ?? Step01Preview;
  const Icon = step.icon;

  return (
    <div
      id={`allocation-panel-${step.step}`}
      role="tabpanel"
      aria-labelledby={`allocation-tab-${step.step}`}
      className="overflow-hidden rounded-xl border border-line bg-surface shadow-hairline"
    >
      {/* Panel header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-elevated px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            className={`grid size-8 place-items-center rounded-btn ${
              step.ai ? 'bg-ai-container text-on-ai-container' : 'bg-secondary text-on-secondary'
            }`}
          >
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium text-ink-muted tabular">
              Step {step.step} of 0{totalSteps}
            </p>
            <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
          </div>
        </div>

        <span className="rounded-sm border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-muted">
          Illustrative workflow preview
        </span>
      </div>

      {/* Stage body */}
      <div className="p-4 sm:p-6">
        <PreviewBody />
      </div>

      {/* Footer step navigation */}
      <div className="flex items-center justify-between gap-2 border-t border-line bg-surface-elevated px-4 py-3 sm:gap-3 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectStep(Math.max(0, stepIndex - 1))}
          disabled={stepIndex === 0}
          className="inline-flex items-center gap-1.5 rounded-btn border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Previous<span className="hidden sm:inline">&nbsp;step</span>
        </button>

        <span className="text-xs font-medium text-ink-muted tabular">
          Stage {stepIndex + 1} / {totalSteps}
        </span>

        <button
          type="button"
          onClick={() => onSelectStep(Math.min(totalSteps - 1, stepIndex + 1))}
          disabled={stepIndex === totalSteps - 1}
          className="inline-flex items-center gap-1.5 rounded-btn bg-primary px-3 py-1.5 text-xs font-semibold text-on-primary transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Next<span className="hidden sm:inline">&nbsp;step</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

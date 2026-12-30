import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import TimetableSubNav from '../components/TimetableSubNav';
import { MOCK_TIMETABLE_CONFLICTS } from '../data/timetable.mock';

const CATEGORIES = ['Room Double-Booking', 'Lecturer Overlap', 'Tight Transition', 'Section Overlap'];

const selectClass =
  'h-9 w-full appearance-none rounded-btn border border-line bg-surface-elevated pl-3 pr-8 text-xs font-medium text-ink transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';

export default function TimetableConflictResolutionPage() {
  const navigate = useNavigate();
  const [issues, setIssues] = useState(MOCK_TIMETABLE_CONFLICTS);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const counts = useMemo(() => {
    const critical = issues.filter((i) => i.severity === 'critical').length;
    const warning = issues.filter((i) => i.severity === 'warning').length;
    const resolved = issues.filter((i) => i.severity === 'resolved').length;
    return { all: issues.length, critical, warning, resolved };
  }, [issues]);

  const roomConflictCount = issues.filter(
    (i) => i.severity === 'critical' && i.category === 'Room Double-Booking',
  ).length;
  const lecturerConflictCount = issues.filter(
    (i) => i.severity === 'critical' && i.category === 'Lecturer Overlap',
  ).length;

  const filteredIssues = useMemo(() => {
    return issues.filter((item) => {
      if (severityFilter !== 'all' && item.severity !== severityFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      return true;
    });
  }, [issues, severityFilter, categoryFilter]);

  const handleResolveIssue = (issueId) => {
    setIssues((prev) =>
      prev.map((item) => (item.id === issueId ? { ...item, severity: 'resolved' } : item)),
    );
    toast.success('Resolution applied to current draft.');
  };

  const handleRerunAudit = () => {
    toast.info('Schedule audit refreshed', {
      description:
        counts.critical > 0
          ? `${counts.critical} critical conflict(s) and ${counts.warning} warning(s) remain.`
          : 'All critical conflicts cleared — timetable is ready to publish.',
    });
  };

  const validationChecks = [
    {
      id: 'rooms',
      label: 'Classroom Double-Bookings',
      detail: roomConflictCount > 0 ? `${roomConflictCount} conflict in Room 304` : '0 room double-bookings',
      state: roomConflictCount > 0 ? 'fail' : 'pass',
    },
    {
      id: 'lecturers',
      label: 'Lecturer Schedule Overlaps',
      detail: lecturerConflictCount > 0 ? `${lecturerConflictCount} conflict for Dr. Alan Mercer` : '0 lecturer overlaps',
      state: lecturerConflictCount > 0 ? 'fail' : 'pass',
    },
    {
      id: 'slots',
      label: 'Unavailable Time Slots',
      detail: '0 faculty availability violations',
      state: 'pass',
    },
    {
      id: 'transitions',
      label: 'Shift & Transition Compliance',
      detail: counts.warning > 0 ? `${counts.warning} tight transition advisory` : 'All transitions verified',
      state: counts.warning > 0 ? 'warn' : 'pass',
    },
    {
      id: 'credits',
      label: 'Section & Credit Integrity',
      detail: '100% credit hours mapped (18/18)',
      state: 'pass',
    },
  ];

  const isBlocked = counts.critical > 0;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="primary">Fall 2026 · BS Computer Science</Badge>
            <Badge tone="neutral">Semester 5A · Morning Shift</Badge>
          </div>
          <h1 className="mt-2 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
            Timetable Conflict Resolution
          </h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Inspect scheduling collisions, compare verified alternative rooms or time slots, and validate the draft
            before publication.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-end">
          <Link
            to="/chair/timetable/builder"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
          >
            <Calendar className="size-3.5" aria-hidden="true" />
            <span>Open Builder</span>
          </Link>
          <button
            type="button"
            onClick={handleRerunAudit}
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn bg-navy px-3 text-xs font-semibold text-white transition-colors duration-100 hover:bg-navy/90 dark:bg-primary dark:text-on-primary"
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            <span>Re-run Audit</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <TimetableSubNav active="resolution" />

      {/* 4 KPI Cards */}
      <section aria-label="Conflict resolution metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card as="article" className={cn('p-4', counts.critical > 0 && 'border-danger/60')}>
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-medium text-ink-muted">Critical Conflicts</p>
            <Badge tone={counts.critical > 0 ? 'danger' : 'success'}>
              {counts.critical > 0 ? 'Blocks Publish' : 'Cleared'}
            </Badge>
          </div>
          <p className={cn('mt-2 text-[26px] font-semibold leading-8 tabular', counts.critical > 0 ? 'text-danger' : 'text-success')}>
            {counts.critical}
          </p>
          <p className="mt-1 text-xs text-ink-muted tabular">
            {roomConflictCount} Room · {lecturerConflictCount} Lecturer
          </p>
        </Card>

        <Card as="article" className={cn('p-4', counts.warning > 0 && 'border-warning/60')}>
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-medium text-ink-muted">Warnings</p>
            <Badge tone="warning">Advisory</Badge>
          </div>
          <p className="mt-2 text-[26px] font-semibold leading-8 text-warning tabular">{counts.warning}</p>
          <p className="mt-1 text-xs text-ink-muted">Tight building transition</p>
        </Card>

        <Card as="article" className="border-success/60 p-4">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-medium text-ink-muted">Resolved Issues</p>
            <Badge tone="success">Verified</Badge>
          </div>
          <p className="mt-2 text-[26px] font-semibold leading-8 text-success tabular">{counts.resolved}</p>
          <p className="mt-1 text-xs text-ink-muted">Cleared in current draft</p>
        </Card>

        <Card as="article" className="p-4">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-medium text-ink-muted">Validation Status</p>
            <Badge tone={isBlocked ? 'danger' : 'success'}>{isBlocked ? 'Blocked' : 'Ready'}</Badge>
          </div>
          <p className="mt-2 text-lg font-semibold leading-8 text-ink">
            {isBlocked ? 'Action Required' : 'Ready to Publish'}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {isBlocked ? `Resolve ${counts.critical} critical conflict${counts.critical === 1 ? '' : 's'}` : 'All critical checks passed'}
          </p>
        </Card>
      </section>

      {/* Filter Bar */}
      <Card className="p-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Filter issues by severity" className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All Issues (${counts.all})` },
              { id: 'critical', label: `Critical (${counts.critical})` },
              { id: 'warning', label: `Warnings (${counts.warning})` },
              { id: 'resolved', label: `Resolved (${counts.resolved})` },
            ].map((tab) => {
              const isActive = severityFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSeverityFilter(tab.id)}
                  className={cn(
                    'h-8 rounded-btn border px-3 text-xs font-semibold transition-colors duration-100',
                    isActive
                      ? 'border-navy bg-navy text-white dark:border-primary dark:bg-primary dark:text-on-primary'
                      : 'border-line bg-surface text-ink-muted hover:bg-surface-elevated hover:text-ink',
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <FilterSelect
            label="Filter by category"
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={CATEGORIES}
            placeholder="All Categories"
          />
        </div>
      </Card>

      {/* Main 2-Column Layout */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(310px,0.75fr)]">
        {/* Left: Issue Resolution Cards */}
        <div className="space-y-4">
          {filteredIssues.map((issue) => {
            if (issue.severity === 'resolved') {
              return (
                <Card key={issue.id} className="border-success/50 bg-success-container/20 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="success">Resolved</Badge>
                        <Badge tone="neutral">{issue.category}</Badge>
                        <span className="text-xs font-medium text-ink-muted">ID: {issue.code}</span>
                      </div>
                      <h2 className="mt-2 text-[15px] font-semibold text-ink">{issue.title}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{issue.clearedSummary}</p>
                    </div>
                    <Badge tone="success">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      Cleared
                    </Badge>
                  </div>
                </Card>
              );
            }

            if (issue.severity === 'warning') {
              return (
                <Card key={issue.id} className="border-warning/60 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="warning">Warning</Badge>
                        <Badge tone="neutral">{issue.category}</Badge>
                        <span className="text-xs font-medium text-ink-muted">ID: {issue.code}</span>
                      </div>
                      <h2 className="mt-2 text-[15px] font-semibold text-ink">{issue.title}</h2>
                    </div>
                    <Badge tone="neutral">{issue.resourceChip}</Badge>
                  </div>

                  <div className="mt-4 rounded-lg border border-line bg-surface-elevated/70 p-3.5 text-xs leading-relaxed text-ink-muted">
                    <p className="font-semibold text-ink">Advisory Details</p>
                    <p className="mt-1">{issue.advisoryText}</p>
                  </div>

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <label className="mb-1.5 block text-xs font-semibold text-ink">Optional Adjustment</label>
                      <div className="relative">
                        <select defaultValue={issue.adjustmentOptions[0]} className={selectClass}>
                          {issue.adjustmentOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                      </div>
                    </div>

                    <Button variant="secondary" size="sm" onClick={() => handleResolveIssue(issue.id)}>
                      Apply / Acknowledge
                    </Button>
                  </div>
                </Card>
              );
            }

            // Critical conflict card
            return (
              <Card key={issue.id} className="border-danger/70 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="danger">Critical</Badge>
                      <Badge tone="neutral">{issue.category}</Badge>
                      <span className="text-xs font-medium text-ink-muted">ID: {issue.code}</span>
                    </div>
                    <h2 className="mt-2 text-[15px] font-semibold text-ink">{issue.title}</h2>
                  </div>
                  <Badge tone="neutral">{issue.resourceChip}</Badge>
                </div>

                <div className="mt-4 rounded-lg border border-line bg-surface-elevated/70 p-3.5 text-xs leading-relaxed text-ink-muted">
                  <p className="font-semibold text-ink">Problem Explanation</p>
                  <p className="mt-1">
                    {issue.explanationParts.before}
                    <strong className="text-ink">{issue.explanationParts.bold1}</strong>
                    {issue.explanationParts.mid1}
                    <strong className="text-ink">{issue.explanationParts.bold2}</strong>
                    {issue.explanationParts.mid2}
                    <strong className="text-ink">{issue.explanationParts.bold3}</strong>
                    {issue.explanationParts.mid3}
                    <strong className="text-ink">{issue.explanationParts.bold4}</strong>
                    {issue.explanationParts.after}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold text-ink">Affected Schedule Entries</p>
                  <div className="overflow-x-auto rounded-lg border border-line">
                    <table className="w-full min-w-[500px] text-left text-xs">
                      <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                        <tr>
                          <th scope="col" className="px-3.5 py-2 font-semibold">Course</th>
                          <th scope="col" className="px-3 py-2 font-semibold">Section</th>
                          <th scope="col" className="px-3 py-2 font-semibold">Lecturer</th>
                          <th scope="col" className="px-3.5 py-2 font-semibold">Time Slot</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line border-t border-line">
                        {issue.affectedEntries.map((entry) => (
                          <tr key={`${entry.course}-${entry.section}`}>
                            <td className="px-3.5 py-2.5 font-semibold text-ink">{entry.course}</td>
                            <td className="px-3 py-2.5 text-ink-muted tabular">{entry.section}</td>
                            <td
                              className={cn(
                                'px-3 py-2.5',
                                entry.dangerLecturer ? 'font-semibold text-danger' : 'text-ink',
                              )}
                            >
                              {entry.lecturer}
                            </td>
                            <td className="px-3.5 py-2.5 text-ink tabular">{entry.slot}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-ink">{issue.primaryLabel}</label>
                    <div className="relative">
                      <select defaultValue={issue.primaryOptions[0]} className={selectClass}>
                        {issue.primaryOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-ink">{issue.alternativeLabel}</label>
                    <div className="relative">
                      <select defaultValue={issue.alternativeOptions[0]} className={selectClass}>
                        {issue.alternativeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-3 border-t border-line pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-primary">{issue.hint}</p>
                  <Button size="sm" onClick={() => handleResolveIssue(issue.id)} className="shrink-0">
                    Apply Resolution
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Right: Sticky Final Validation Report */}
        <aside className="xl:sticky xl:top-20 xl:self-start">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-2 border-b border-line pb-3.5">
              <div>
                <h2 className="text-[15px] font-semibold text-ink">Final Validation Report</h2>
                <p className="mt-0.5 text-xs text-ink-muted">Live readiness audit for Fall 2026</p>
              </div>
              <Badge tone={isBlocked ? 'danger' : 'success'}>{isBlocked ? 'Blocked' : 'Ready'}</Badge>
            </div>

            <ul className="mt-3 divide-y divide-line">
              {validationChecks.map((check) => (
                <li key={check.id} className="flex items-start justify-between gap-3 py-3">
                  <div className="flex items-start gap-2.5">
                    {check.state === 'fail' && <XCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden="true" />}
                    {check.state === 'warn' && (
                      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                    )}
                    {check.state === 'pass' && (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-xs font-semibold text-ink">{check.label}</p>
                      <p className="mt-0.5 text-[11px] text-ink-muted">{check.detail}</p>
                    </div>
                  </div>
                  <Badge tone={check.state === 'fail' ? 'danger' : check.state === 'warn' ? 'warning' : 'success'}>
                    {check.state === 'fail' ? 'Fail' : check.state === 'warn' ? 'Warn' : 'Pass'}
                  </Badge>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => {
                  if (isBlocked) {
                    toast.error(`Resolve ${counts.critical} critical conflict(s) before publishing.`);
                  } else {
                    navigate('/chair/timetable/publish');
                  }
                }}
                className={cn(
                  'inline-flex h-9 w-full items-center justify-center rounded-btn text-xs font-semibold transition-colors duration-100',
                  isBlocked
                    ? 'bg-navy text-white hover:bg-navy/90 dark:bg-surface-elevated dark:text-ink'
                    : 'bg-primary text-on-primary hover:bg-primary-hover',
                )}
              >
                Proceed to Publish Timetable
              </button>
              <p className="text-center text-[11px] text-ink-muted">
                {isBlocked
                  ? 'Resolve all critical conflicts above to unlock final publication.'
                  : 'All critical checks passed. Ready for final release.'}
              </p>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

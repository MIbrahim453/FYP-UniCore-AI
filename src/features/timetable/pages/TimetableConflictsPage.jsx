import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import TimetableSubNav from '../components/TimetableSubNav';
import { MOCK_TIMETABLE_CONFLICTS } from '../data/timetable.mock';

const INITIAL_CRITICAL = MOCK_TIMETABLE_CONFLICTS.filter((c) => c.severity === 'critical');

export default function TimetableConflictsPage() {
  const [resolvedIds, setResolvedIds] = useState([]);

  const lecturerConflicts = INITIAL_CRITICAL.filter(
    (c) => c.category === 'Lecturer Overlap' && !resolvedIds.includes(c.id),
  ).length;
  const roomConflicts = INITIAL_CRITICAL.filter(
    (c) => c.category === 'Room Double-Booking' && !resolvedIds.includes(c.id),
  ).length;

  const kpis = [
    { id: 'lecturer', label: 'Lecturer Conflicts', value: lecturerConflicts, danger: lecturerConflicts > 0 },
    { id: 'room', label: 'Room Conflicts', value: roomConflicts, danger: roomConflicts > 0 },
    { id: 'overlapping', label: 'Overlapping Classes', value: 0, danger: false },
    { id: 'unavailable', label: 'Unavailable Slots', value: 0, danger: false },
  ];

  const handleApplyFix = (conflict) => {
    setResolvedIds((prev) => [...prev, conflict.id]);
    toast.success(`Applied suggested fix for ${conflict.title}`, {
      description: 'Updated in local draft state (timetable API not connected yet).',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Conflict Detection</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Automated schedule audit for BS Computer Science · Semester 5A (Fall 2026).
        </p>
      </div>

      {/* Sub-navigation */}
      <TimetableSubNav active="conflicts" />

      {/* 4 KPI Cards */}
      <section aria-label="Conflict summary counts" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.id} as="article" className="p-4">
            <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
            <p
              className={cn(
                'mt-1.5 text-[28px] font-semibold leading-9 tracking-[-0.25px] tabular',
                kpi.danger ? 'text-danger' : 'text-ink',
              )}
            >
              {kpi.value}
            </p>
          </Card>
        ))}
      </section>

      {/* Conflict Cards */}
      <div className="space-y-4">
        {INITIAL_CRITICAL.map((conflict) => {
          const isResolved = resolvedIds.includes(conflict.id);
          return (
            <Card
              key={conflict.id}
              className={cn(
                'p-5 transition-colors duration-150',
                isResolved ? 'border-success/50 bg-success-container/20' : 'border-danger/70',
              )}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={isResolved ? 'success' : 'danger'}>
                      {isResolved ? 'Resolved' : conflict.category}
                    </Badge>
                  </div>
                  <h2 className="mt-2.5 text-[15px] font-semibold text-ink">{conflict.title}</h2>
                  <p className="mt-1 text-[13px] text-ink-muted">
                    {isResolved ? conflict.clearedSummary : conflict.summary}
                  </p>
                  {!isResolved && (
                    <p className="mt-2 text-xs font-semibold text-primary">{conflict.suggestedAlternative}</p>
                  )}
                </div>

                <div className="shrink-0">
                  {isResolved ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-success-container px-3 py-1.5 text-xs font-semibold text-on-success-container">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      Fix Applied
                    </span>
                  ) : (
                    <Button size="sm" onClick={() => handleApplyFix(conflict)}>
                      Apply Fix
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GripVertical } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import TimetableSubNav from '../components/TimetableSubNav';
import {
  BUILDER_DAYS,
  BUILDER_SLOTS,
  INITIAL_BUILDER_GRID,
  MOCK_BUILDER_PALETTE,
} from '../data/timetable.mock';

const PALETTE_STYLES = {
  primary: 'border-primary/40 bg-primary-container/60 text-on-primary-container',
  ai: 'border-ai/40 bg-ai-container/60 text-on-ai-container',
  success: 'border-success/40 bg-success-container/60 text-on-success-container',
};

const CELL_CARD_STYLES = {
  primary: 'border-l-[3px] border-l-primary bg-primary-container/50 text-on-primary-container',
  ai: 'border-l-[3px] border-l-ai bg-ai-container/50 text-on-ai-container',
  success: 'border-l-[3px] border-l-success bg-success-container/50 text-on-success-container',
  conflict: 'border border-danger bg-danger-container/55 text-on-danger-container',
};

export default function TimetableBuilderPage() {
  const [grid, setGrid] = useState(INITIAL_BUILDER_GRID);
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const conflictCount = Object.values(grid).reduce(
    (sum, row) => sum + Object.values(row).filter((cell) => cell?.color === 'conflict').length,
    0,
  );

  const assignCourseToSlot = (slot, day, courseId) => {
    const course = MOCK_BUILDER_PALETTE.find((item) => item.id === courseId);
    if (!course) return;
    setGrid((prev) => ({
      ...prev,
      [slot]: {
        ...prev[slot],
        [day]: { title: course.title, meta: course.meta, color: course.color },
      },
    }));
    setSelectedCourseId(null);
    toast.success(`Placed ${course.title} into ${day} (${slot}).`);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Timetable Builder</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Fall 2026 · BS Computer Science · Semester 5 · Section A · Morning Shift
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {conflictCount > 0 && (
            <Link to="/chair/timetable/resolution">
              <Badge tone="danger" className="px-3 py-1.5 text-xs hover:opacity-90">
                {conflictCount} Conflicts Found
              </Badge>
            </Link>
          )}
          <Link
            to="/chair/timetable/publish"
            className="inline-flex h-8 items-center justify-center rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
          >
            Preview &amp; Publish
          </Link>
        </div>
      </div>

      {/* Sub-navigation */}
      <TimetableSubNav active="builder" />

      {/* Draggable Course Palette Card */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-ink">Allocated Courses (Drag to Weekly Slot)</p>
          <span className="text-xs text-ink-muted">Color-coded by course</span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          {MOCK_BUILDER_PALETTE.map((course) => {
            const isSelected = selectedCourseId === course.id;
            return (
              <button
                key={course.id}
                type="button"
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.setData('text/plain', course.id);
                  setSelectedCourseId(course.id);
                }}
                onClick={() => setSelectedCourseId((prev) => (prev === course.id ? null : course.id))}
                className={cn(
                  'inline-flex h-8 cursor-grab items-center gap-1.5 rounded-btn border px-3 text-xs font-semibold transition-all duration-100 active:cursor-grabbing',
                  PALETTE_STYLES[course.color],
                  isSelected && 'ring-2 ring-primary ring-offset-1 ring-offset-surface',
                )}
              >
                <GripVertical className="size-3.5 opacity-60" aria-hidden="true" />
                <span>{course.label}</span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Weekly Grid Table Card */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] table-fixed text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="w-[130px] px-5 py-3 font-semibold">
                  Time Slot
                </th>
                {BUILDER_DAYS.map((day) => (
                  <th key={day} scope="col" className="px-2.5 py-3 font-semibold">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line">
              {BUILDER_SLOTS.map((slot) => (
                <tr key={slot}>
                  <th
                    scope="row"
                    className="align-top px-5 py-4 text-xs font-semibold text-ink tabular"
                  >
                    {slot}
                  </th>
                  {BUILDER_DAYS.map((day) => {
                    const entry = grid[slot]?.[day] ?? null;
                    return (
                      <td
                        key={day}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                          event.preventDefault();
                          const droppedId = event.dataTransfer.getData('text/plain');
                          if (droppedId) assignCourseToSlot(slot, day, droppedId);
                        }}
                        className="align-top px-2.5 py-3"
                      >
                        {entry ? (
                          <div
                            className={cn(
                              'rounded-lg px-3 py-2.5 text-xs leading-snug',
                              CELL_CARD_STYLES[entry.color],
                            )}
                          >
                            <p className="font-semibold">{entry.title}</p>
                            <p className="mt-0.5 text-[11px] opacity-90">{entry.meta}</p>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              if (selectedCourseId) {
                                assignCourseToSlot(slot, day, selectedCourseId);
                              }
                            }}
                            aria-label={`Empty slot ${day} ${slot}`}
                            className={cn(
                              'flex h-14 w-full items-center justify-center rounded-lg text-xs text-ink-muted transition-colors duration-100',
                              selectedCourseId
                                ? 'border border-dashed border-primary/50 bg-primary-container/20 hover:bg-primary-container/40'
                                : 'hover:bg-surface-elevated/60',
                            )}
                          >
                            {selectedCourseId ? 'Place here' : '—'}
                          </button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

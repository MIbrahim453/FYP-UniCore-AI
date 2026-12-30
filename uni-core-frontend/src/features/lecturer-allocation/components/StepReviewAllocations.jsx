import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { MOCK_LECTURER_CAPACITY, MOCK_UNASSIGNED_COURSES } from '../data/allocation.mock';

const ELIGIBLE_LECTURERS = MOCK_LECTURER_CAPACITY.filter((lec) => lec.currentLoad < lec.approvedMax);

function getLecturerLabel(lecturer, courseId) {
  const isRank1 =
    (courseId === 'cs-301' && lecturer.id === 'lec-mercer') ||
    (courseId === 'cs-330' && lecturer.id === 'lec-chen') ||
    (courseId === 'cs-322' && lecturer.id === 'lec-oconnor');
  return isRank1 ? `${lecturer.name} (AI Rank #1)` : lecturer.name;
}

export default function StepReviewAllocations({
  selectedCourseIds,
  chosenLecturers,
  proposedCaps,
  onChangeLecturer,
  onRemoveLecturer,
  onBack,
  onProceed,
}) {
  const courses = MOCK_UNASSIGNED_COURSES.filter((c) => selectedCourseIds.has(c.id));

  // Compute total newly assigned credits per lecturer across this draft
  const addedCreditsByLecturer = {};
  for (const course of courses) {
    const lecId = chosenLecturers[course.id];
    if (lecId) {
      addedCreditsByLecturer[lecId] = (addedCreditsByLecturer[lecId] ?? 0) + course.creditHours;
    }
  }

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden" aria-label="Draft course allocations review">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Assigned Course
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Credits
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Selected Lecturer (Manual Reassign)
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Capacity Status
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Workload &amp; Conflicts
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Remove
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {courses.map((course) => {
                const assignedId = chosenLecturers[course.id] ?? '';
                const lecturer = MOCK_LECTURER_CAPACITY.find((item) => item.id === assignedId);
                const maxCap = lecturer ? (proposedCaps[lecturer.id] ?? lecturer.approvedMax) : 0;
                const projectedLoad = lecturer
                  ? lecturer.currentLoad + (addedCreditsByLecturer[lecturer.id] ?? 0)
                  : 0;
                const isOverCap = Boolean(lecturer) && projectedLoad > maxCap;

                let conflictNote = 'Primary specialist at capacity';
                if (lecturer) {
                  if (isOverCap) {
                    conflictNote = `Exceeds cap by ${projectedLoad - maxCap} Cr Hrs`;
                  } else if (lecturer.shiftStatus.includes('Afternoon') && !lecturer.shiftStatus.includes('Morning')) {
                    conflictNote = 'Balanced · Afternoon shift';
                  } else {
                    conflictNote = 'Optimal · No conflicts';
                  }
                }

                return (
                  <tr key={course.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-5 py-4 font-semibold text-ink">{course.name}</td>
                    <td className="px-4 py-4 font-medium text-ink tabular">{course.creditHours}</td>
                    <td className="px-4 py-4">
                      <div className="relative max-w-[260px]">
                        <select
                          aria-label={`Select lecturer for ${course.name}`}
                          value={assignedId}
                          onChange={(event) => onChangeLecturer(course.id, event.target.value)}
                          className="h-9 w-full cursor-pointer appearance-none rounded-btn border border-line bg-surface pl-3 pr-8 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                        >
                          <option value="" className="bg-surface text-ink-muted">
                            Unassigned (Requires Manual Pick)
                          </option>
                          {ELIGIBLE_LECTURERS.map((option) => (
                            <option key={option.id} value={option.id} className="bg-surface text-ink">
                              {getLecturerLabel(option, course.id)}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted"
                          aria-hidden="true"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      {lecturer ? (
                        <Badge tone={isOverCap ? 'danger' : 'success'}>
                          {projectedLoad} / {maxCap} Cr Hrs
                        </Badge>
                      ) : (
                        <Badge tone="warning">Unassigned</Badge>
                      )}
                    </td>
                    <td className="px-4 py-4 text-ink-muted">{conflictNote}</td>
                    <td className="px-5 py-4 text-right">
                      {lecturer && (
                        <button
                          type="button"
                          onClick={() => onRemoveLecturer(course.id)}
                          aria-label={`Remove lecturer from ${course.name}`}
                          className="inline-flex h-7 items-center rounded-btn bg-danger-container px-2.5 text-xs font-semibold text-on-danger-container transition-opacity duration-100 hover:opacity-85"
                        >
                          Remove
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="secondary" onClick={onBack}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Recommendations
        </Button>

        <Button onClick={onProceed}>
          Proceed to Confirmation
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

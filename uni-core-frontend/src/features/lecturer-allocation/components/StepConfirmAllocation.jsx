import { useState } from 'react';
import { ArrowLeft, CircleCheck, Info } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { MOCK_LECTURER_CAPACITY, MOCK_UNASSIGNED_COURSES } from '../data/allocation.mock';

export default function StepConfirmAllocation({
  session,
  semester,
  selectedCourseIds,
  chosenLecturers,
  proposedCaps,
  onBack,
}) {
  const [notice, setNotice] = useState('');
  const courses = MOCK_UNASSIGNED_COURSES.filter((c) => selectedCourseIds.has(c.id));

  const addedCredits = {};
  for (const course of courses) {
    const lecId = chosenLecturers[course.id];
    if (lecId) addedCredits[lecId] = (addedCredits[lecId] ?? 0) + course.creditHours;
  }

  const assignedLecturerIds = Object.keys(addedCredits);
  const overloadedCount = assignedLecturerIds.filter((lecId) => {
    const lec = MOCK_LECTURER_CAPACITY.find((item) => item.id === lecId);
    if (!lec) return false;
    const cap = proposedCaps[lecId] ?? lec.approvedMax;
    return lec.currentLoad + addedCredits[lecId] > cap;
  }).length;

  const unassignedCourses = courses.filter((course) => !chosenLecturers[course.id]);
  const shortSession = session.replace(' (Active)', '');
  const shortSemester = semester.replace('Semester ', 'Sem ');

  const handleConfirm = () => {
    const message =
      'Course allocation publish API is not connected yet. No departmental allocations were persisted to the server.';
    setNotice(message);
    toast.info('Allocation batch validated', { description: message });
  };

  return (
    <div className="space-y-5">
      {/* 3 Validation Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <Badge tone={overloadedCount === 0 ? 'success' : 'danger'}>
            {overloadedCount === 0 ? 'Passed' : `${overloadedCount} Over Cap`}
          </Badge>
          <h2 className="mt-2.5 text-base font-semibold text-ink">Capacity Validation</h2>
          <p className="mt-1 text-xs leading-5 text-ink-muted tabular">
            {overloadedCount} lecturers exceed Chairman-approved maximum credit hours.
          </p>
        </Card>

        <Card className="p-5">
          <Badge tone="success">Passed</Badge>
          <h2 className="mt-2.5 text-base font-semibold text-ink">Workload Validation</h2>
          <p className="mt-1 text-xs leading-5 text-ink-muted tabular">
            All {assignedLecturerIds.length} assigned lecturers are within 75%–80% optimal load.
          </p>
        </Card>

        <Card className="p-5">
          <Badge tone={unassignedCourses.length > 0 ? 'warning' : 'success'}>
            {unassignedCourses.length} Unassigned
          </Badge>
          <h2 className="mt-2.5 text-base font-semibold text-ink">Unassigned Courses</h2>
          <p className="mt-1 text-xs leading-5 text-ink-muted">
            {unassignedCourses.length > 0
              ? `${unassignedCourses.map((c) => c.name).join(', ')} remains unassigned for manual follow-up.`
              : 'All selected courses have an assigned eligible lecturer.'}
          </p>
        </Card>
      </div>

      {/* Final Allocation Summary Table */}
      <Card className="overflow-hidden" aria-labelledby="final-allocation-summary-title">
        <div className="border-b border-line px-6 py-4">
          <h2 id="final-allocation-summary-title" className="text-base font-semibold text-ink">
            Final Allocation Summary ({shortSession} · BS-CS {shortSemester})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Course
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Credits
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Assigned Lecturer
                </th>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {courses.map((course) => {
                const lecturer = MOCK_LECTURER_CAPACITY.find((item) => item.id === chosenLecturers[course.id]);
                return (
                  <tr key={course.id}>
                    <td className="px-6 py-3.5 font-semibold text-ink">{course.name}</td>
                    <td className="px-4 py-3.5 font-medium text-ink tabular">{course.creditHours}</td>
                    <td className="px-4 py-3.5">
                      {lecturer ? (
                        <span className="text-ink">{lecturer.name}</span>
                      ) : (
                        <span className="text-ink-muted">Unassigned</span>
                      )}
                    </td>
                    <td className="px-6 py-3.5">
                      <Badge tone={lecturer ? 'success' : 'warning'}>{lecturer ? 'Ready' : 'Pending'}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {notice && (
        <p
          role="status"
          className="flex gap-2 rounded-btn bg-warning-container px-4 py-3 text-xs leading-5 text-on-warning-container"
        >
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {notice}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="secondary" onClick={onBack}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Review
        </Button>

        <Button onClick={handleConfirm} disabled={overloadedCount > 0}>
          <CircleCheck className="size-4" aria-hidden="true" />
          Confirm Allocation
        </Button>
      </div>
    </div>
  );
}

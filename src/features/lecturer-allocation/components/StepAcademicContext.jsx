import { ArrowRight } from 'lucide-react';
import FormField from '../../../components/Forms/FormField';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import {
  ALLOCATION_PROGRAMS,
  ALLOCATION_SEMESTERS,
  ALLOCATION_SESSIONS,
  MOCK_UNASSIGNED_COURSES,
} from '../data/allocation.mock';

export default function StepAcademicContext({
  session,
  onSessionChange,
  semester,
  onSemesterChange,
  program,
  onProgramChange,
  selectedCourseIds,
  onToggleCourse,
  onContinue,
}) {
  const selectedCourses = MOCK_UNASSIGNED_COURSES.filter((c) => selectedCourseIds.has(c.id));
  const totalCredits = selectedCourses.reduce((sum, item) => sum + item.creditHours, 0);

  return (
    <div className="space-y-5">
      {/* Academic Context Card */}
      <Card className="p-6" aria-labelledby="academic-context-title">
        <h2 id="academic-context-title" className="text-base font-semibold text-ink">
          Academic Context
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <FormField
            label="Academic Session"
            as="select"
            value={session}
            onChange={(event) => onSessionChange(event.target.value)}
          >
            {ALLOCATION_SESSIONS.map((item) => (
              <option key={item} value={item} className="bg-surface text-ink">
                {item}
              </option>
            ))}
          </FormField>

          <FormField
            label="Semester"
            as="select"
            value={semester}
            onChange={(event) => onSemesterChange(event.target.value)}
          >
            {ALLOCATION_SEMESTERS.map((item) => (
              <option key={item} value={item} className="bg-surface text-ink">
                {item}
              </option>
            ))}
          </FormField>

          <FormField
            label="Program"
            as="select"
            value={program}
            onChange={(event) => onProgramChange(event.target.value)}
          >
            {ALLOCATION_PROGRAMS.map((item) => (
              <option key={item} value={item} className="bg-surface text-ink">
                {item}
              </option>
            ))}
          </FormField>

          <FormField
            label="Department"
            value="Computer Science (DEPT-CS)"
            readOnly
            disabled
            className="cursor-not-allowed bg-surface-elevated text-ink-muted"
          />
        </div>
      </Card>

      {/* Select Courses Table Card */}
      <Card className="overflow-hidden" aria-labelledby="select-courses-title">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
          <div>
            <h2 id="select-courses-title" className="text-base font-semibold text-ink">
              Select Courses for Allocation
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Unassigned courses in {program.replace(/\s*\([^)]*\)$/, '')} · {semester} ({session.replace(' (Active)', '')}).
            </p>
          </div>

          <Badge tone="primary">
            {selectedCourses.length} {selectedCourses.length === 1 ? 'Course' : 'Courses'} · {totalCredits} Cr Hrs Selected
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="w-12 px-5 py-3">
                  <span className="sr-only">Select</span>
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Course Code &amp; Name
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Credit Hours
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Course Type
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Classification
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {MOCK_UNASSIGNED_COURSES.map((course) => {
                const checked = selectedCourseIds.has(course.id);
                return (
                  <tr
                    key={course.id}
                    onClick={() => onToggleCourse(course.id)}
                    className="cursor-pointer transition-colors duration-100 hover:bg-surface-elevated/60"
                  >
                    <td className="px-5 py-4" onClick={(event) => event.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleCourse(course.id)}
                        aria-label={`Select ${course.name}`}
                        className="size-4 cursor-pointer rounded-full border-line accent-brand"
                      />
                    </td>
                    <td className="px-4 py-4 font-semibold text-ink">{course.name}</td>
                    <td className="px-4 py-4 text-ink tabular">{course.creditDisplay}</td>
                    <td className="px-4 py-4 text-ink-muted">{course.type}</td>
                    <td className="px-4 py-4 text-ink-muted">{course.classification}</td>
                    <td className="px-5 py-4">
                      <Badge tone="warning">{course.status}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button onClick={onContinue} disabled={selectedCourses.length === 0}>
          Continue to Lecturer Capacity
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

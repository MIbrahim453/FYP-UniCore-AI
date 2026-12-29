import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Pencil } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { MOCK_DEPARTMENT_STUDENTS, STANDING_TONES } from '../data/students.mock';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function StudentDetailPage() {
  const { studentId } = useParams();
  const { term } = useOutletContext();
  const student = MOCK_DEPARTMENT_STUDENTS.find((item) => item.id === studentId);

  if (!student) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={GraduationCap}
            title="Student profile not found"
            description="The requested student profile could not be found in this preview dataset."
            action={
              <Link to="/chair/students" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Student Directory
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const enrolledCourses = student.enrolledCourses ?? [];
  const academicHistory = student.academicHistory ?? [];
  const activeTermLabel = term?.label ?? 'Fall 2026';

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Top Profile Banner Card */}
      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <span className="grid size-13 shrink-0 place-items-center rounded-full bg-navy text-base font-bold text-white dark:bg-primary dark:text-on-primary">
              {getInitials(student.name)}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{student.name}</h1>
                <Badge tone={STANDING_TONES[student.standing] ?? 'neutral'}>{student.standing}</Badge>
              </div>
              <p className="mt-0.5 text-[13px] text-ink-muted tabular">
                {student.rollId} · {student.program} · {student.semester} · DEPT-CS
              </p>
            </div>
          </div>

          <Link
            to={`/chair/students/${student.id}/edit`}
            className={cn(buttonVariants({ variant: 'primary' }), 'self-start sm:self-auto')}
          >
            <Pencil className="size-4" aria-hidden="true" />
            Edit Student
          </Link>
        </div>
      </Card>

      {/* Row 1: 4 KPI Cards */}
      <section aria-label="Student academic summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">Cumulative GPA</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {student.cgpa}
            <span className="ml-1 text-xs font-normal text-ink-muted">/ 4.00</span>
          </p>
        </Card>

        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">Credits Earned</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {student.creditsEarned ?? '—'}
            {student.creditsRequired && (
              <span className="ml-1 text-xs font-normal text-ink-muted">/ {student.creditsRequired}</span>
            )}
          </p>
        </Card>

        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">{activeTermLabel} Attendance</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {student.attendance}
          </p>
        </Card>

        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">Faculty Advisor</p>
          <p className="mt-2 text-base font-semibold text-ink">{student.advisor ?? 'Unassigned'}</p>
        </Card>
      </section>

      {/* Row 2: Academic & Program Details */}
      <Card className="p-6" aria-labelledby="student-program-details-title">
        <h2 id="student-program-details-title" className="text-base font-semibold text-ink">
          Academic &amp; Program Details
        </h2>

        <dl className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-ink-muted">Program</dt>
            <dd className="mt-1 text-sm font-medium text-ink">{student.programFull ?? student.program}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Admission Cohort</dt>
            <dd className="mt-1 text-sm font-medium text-ink tabular">{student.cohortFull ?? student.cohort ?? '—'}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs font-medium text-ink-muted">Institutional Email</dt>
            <dd className="mt-1 truncate text-sm font-medium text-ink">{student.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Department Boundary</dt>
            <dd className="mt-1 text-sm font-medium text-ink">Computer Science (DEPT-CS)</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Current Semester</dt>
            <dd className="mt-1 text-sm font-medium text-ink tabular">
              {student.semesterCreditsNote ?? student.semester}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">DMC Status</dt>
            <dd className="mt-1 text-sm font-medium text-ink">{student.dmcStatus ?? 'Pending Verification'}</dd>
          </div>
        </dl>
      </Card>

      {/* Row 3: Current Course Enrollment */}
      <Card className="overflow-hidden" aria-labelledby="student-enrollment-title">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 id="student-enrollment-title" className="text-base font-semibold text-ink">
            Current Course Enrollment ({activeTermLabel})
          </h2>
          {student.enrollmentSummary && (
            <span className="text-xs font-medium text-ink-muted tabular">{student.enrollmentSummary}</span>
          )}
        </div>

        {enrolledCourses.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            Current semester course enrollments will appear here once connected to the backend.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Course
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Instructor
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Credits
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Attendance
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Mid-Term
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {enrolledCourses.map((course) => (
                  <tr key={course.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-medium text-ink">{course.name}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{course.instructor}</td>
                    <td className="px-4 py-3.5 font-medium text-ink tabular">{course.credits}</td>
                    <td className="px-4 py-3.5 font-medium text-ink tabular">{course.attendance}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={course.midtermTone ?? 'primary'}>{course.midterm}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Row 4: Academic History */}
      <Card className="overflow-hidden" aria-labelledby="student-history-title">
        <div className="border-b border-line px-6 py-4">
          <h2 id="student-history-title" className="text-base font-semibold text-ink">
            Academic History
          </h2>
        </div>

        {academicHistory.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            Prior semester transcripts and GPA history will appear here once connected to the backend.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Term
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Credits Earned
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Term GPA
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Standing
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {academicHistory.map((item) => (
                  <tr key={item.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-medium text-ink">{item.term}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{item.credits}</td>
                    <td className="px-4 py-3.5 font-semibold text-ink tabular">{item.gpa}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={STANDING_TONES[item.standing] ?? 'neutral'}>{item.standing}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

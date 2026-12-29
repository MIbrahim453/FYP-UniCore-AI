import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { COURSE_STATUS_TONES, MOCK_COURSE_CATALOGUE } from '../data/courses.mock';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const { term } = useOutletContext();
  const course = MOCK_COURSE_CATALOGUE.find((item) => item.id === courseId);

  if (!course) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={BookOpen}
            title="Course not found"
            description="The requested course could not be found in this preview catalogue."
            action={
              <Link to="/chair/courses" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Catalogue
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const history = course.history ?? [];

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Top Banner Card */}
      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">
                {course.code} · {course.title}
              </h1>
              <Badge tone={COURSE_STATUS_TONES[course.status] ?? 'neutral'}>{course.status}</Badge>
            </div>
            <p className="mt-1 text-[13px] text-ink-muted tabular">
              {course.creditsSummary ?? `${course.credits} Credit Hours`} · {course.type} · {course.classification} ·{' '}
              {course.semester}
            </p>
          </div>

          <Link
            to="/chair/courses"
            className={cn(buttonVariants({ variant: 'secondary' }), 'self-start sm:self-auto')}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Catalogue
          </Link>
        </div>
      </Card>

      {/* Row 1: Course Description & Structure + Lecturer Assignment */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
        <Card className="flex flex-col justify-between p-6" aria-labelledby="course-description-title">
          <div>
            <h2 id="course-description-title" className="text-base font-semibold text-ink">
              Course Description &amp; Structure
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-ink-muted">
              {course.description ?? 'Detailed syllabus description and learning outcomes will appear here once connected.'}
            </p>
          </div>

          <dl className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-ink-muted">Program Associations</dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {course.programAssociations ?? `${course.program} (${course.type})`}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">Prerequisites</dt>
              <dd className="mt-1 text-sm font-medium text-ink">{course.prerequisites ?? 'None specified'}</dd>
            </div>
          </dl>
        </Card>

        <Card className="flex flex-col justify-between p-6" aria-labelledby="course-lecturer-title">
          <div>
            <h2 id="course-lecturer-title" className="text-base font-semibold text-ink">
              Lecturer Assignment
            </h2>

            {course.lecturer ? (
              <div className="mt-4 flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white dark:bg-primary dark:text-on-primary">
                  {course.lecturer.initials}
                </span>
                <div className="min-w-0">
                  <Link
                    to={`/chair/faculty/${course.lecturer.id}`}
                    className="block truncate text-sm font-semibold text-primary hover:underline"
                  >
                    {course.lecturer.name}
                  </Link>
                  <p className="text-xs text-ink-muted">{course.lecturer.meta}</p>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-ink-muted">No lecturer assigned for the active term.</p>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs">
            <span className="text-ink-muted">{term?.label ?? 'Fall 2026'} Enrollment</span>
            <span className="font-semibold text-ink tabular">{course.enrollmentSeats ?? '—'}</span>
          </div>
        </Card>
      </div>

      {/* Row 2: Course Academic History */}
      <Card className="overflow-hidden" aria-labelledby="course-history-title">
        <div className="border-b border-line px-6 py-4">
          <h2 id="course-history-title" className="text-base font-semibold text-ink">
            Course Academic History
          </h2>
        </div>

        {history.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            Prior semester delivery records will appear here once connected to the backend.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Term
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Assigned Lecturer
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Enrolled
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Pass Rate
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Avg Grade
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {history.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-medium text-ink tabular">{row.term}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.lecturer}</td>
                    <td className="px-4 py-3.5 font-medium text-ink tabular">{row.enrolled}</td>
                    <td className="px-4 py-3.5 font-medium text-ink tabular">{row.passRate}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={row.gradeTone ?? 'primary'}>{row.avgGrade}</Badge>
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

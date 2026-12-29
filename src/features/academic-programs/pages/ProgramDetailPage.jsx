import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Layers, Pencil } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { MOCK_ACADEMIC_PROGRAMS, PROGRAM_STATUS_TONES } from '../data/programs.mock';

const numberFormat = new Intl.NumberFormat('en-US');

export default function ProgramDetailPage() {
  const { programId } = useParams();
  const program = MOCK_ACADEMIC_PROGRAMS.find((item) => item.id === programId);

  if (!program) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={Layers}
            title="Academic program not found"
            description="The requested degree program could not be found in this preview dataset."
            action={
              <Link to="/chair/programs" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Academic Programs
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const curriculumCourses = program.curriculumCourses ?? [];

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Top Banner Card */}
      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{program.name}</h1>
              <Badge tone={PROGRAM_STATUS_TONES[program.status] ?? 'neutral'}>{program.status}</Badge>
            </div>
            <p className="mt-1 text-[13px] text-ink-muted">
              {program.code} · {program.degreeType} · {program.department}
            </p>
          </div>

          <Link
            to={`/chair/programs/${program.id}/edit`}
            className={cn(buttonVariants({ variant: 'primary' }), 'self-start sm:self-auto')}
          >
            <Pencil className="size-4" aria-hidden="true" />
            Edit Program
          </Link>
        </div>
      </Card>

      {/* Row 1: 4 KPI Cards */}
      <section aria-label="Program summary metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">Duration</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {program.durationShort}
            {program.durationNote && (
              <span className="ml-1.5 text-xs font-normal text-ink-muted">{program.durationNote}</span>
            )}
          </p>
        </Card>

        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">Total Credit Hours</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {program.credits}
          </p>
        </Card>

        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">Enrolled Students</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {numberFormat.format(program.enrolledStudents)}
          </p>
        </Card>

        <Card as="article" className="p-5">
          <p className="text-xs font-medium text-ink-muted">Program Coordinator</p>
          <p className="mt-2 text-base font-semibold text-ink">{program.coordinator}</p>
        </Card>
      </section>

      {/* Row 2: Program Overview */}
      <Card className="p-6" aria-labelledby="program-overview-title">
        <h2 id="program-overview-title" className="text-base font-semibold text-ink">
          Program Overview
        </h2>
        <p className="mt-2 text-sm leading-6 text-ink-muted">{program.overview}</p>

        <dl className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-ink-muted">Department</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{program.department}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Minimum CGPA to Graduate</dt>
            <dd className="mt-1 text-sm font-semibold text-ink tabular">{program.minCgpa}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">Active Courses</dt>
            <dd className="mt-1 text-sm font-semibold text-ink tabular">{program.activeCoursesSummary}</dd>
          </div>
        </dl>
      </Card>

      {/* Row 3: Program Curriculum Courses */}
      <Card className="overflow-hidden" aria-labelledby="program-curriculum-title">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 id="program-curriculum-title" className="text-base font-semibold text-ink">
            Program Curriculum Courses
          </h2>
          <Link to="/chair/courses" className="text-xs font-medium text-primary hover:underline">
            View Full Catalogue
          </Link>
        </div>

        {curriculumCourses.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            Curriculum course mappings for this program will appear here once connected to the backend.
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
                    Semester
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Type
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Credits
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {curriculumCourses.map((course) => (
                  <tr key={course.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5">
                      <Link to="/chair/courses" className="font-medium text-primary hover:underline">
                        {course.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted tabular">{course.semester}</td>
                    <td className="px-4 py-3.5 text-ink">{course.type}</td>
                    <td className="px-4 py-3.5 font-medium text-ink tabular">{course.credits}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone="success">{course.status}</Badge>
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

import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Pencil } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { MOCK_ACADEMIC_SESSIONS } from '../data/academicSessions.mock';

const numberFormat = new Intl.NumberFormat('en-US');

const SEMESTER_STATUS_TONES = {
  Active: 'success',
  Scheduled: 'primary',
  Draft: 'neutral',
  Completed: 'neutral',
};

export default function AcademicSessionDetailPage() {
  const { sessionId } = useParams();
  const session = MOCK_ACADEMIC_SESSIONS.find((item) => item.id === sessionId);

  if (!session) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={CalendarDays}
            title="Academic session not found"
            description="The requested academic session could not be found in this preview dataset."
            action={
              <Link to="/admin/academic-sessions" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Academic Sessions
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const metrics = session.metrics;
  const configuredSemesters = session.configuredSemesters ?? [];

  const kpiCards = [
    {
      label: 'Active Semesters',
      value: numberFormat.format(metrics?.activeSemesters ?? session.semestersCount),
    },
    {
      label: 'Enrolled Students',
      value: metrics?.enrolledStudents != null ? numberFormat.format(metrics.enrolledStudents) : '—',
    },
    {
      label: 'Course Offerings',
      value: metrics?.courseOfferings != null ? numberFormat.format(metrics.courseOfferings) : '—',
    },
    {
      label: 'Teaching Faculty',
      value: metrics?.teachingFaculty != null ? numberFormat.format(metrics.teachingFaculty) : '—',
    },
  ];

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{session.name}</h1>
            <Badge tone={session.isCurrent ? 'success' : session.statusTone}>
              {session.isCurrent ? 'Current Session' : session.status}
            </Badge>
          </div>
          <p className="mt-0.5 text-[13px] text-ink-muted tabular">
            {session.startDate} – {session.endDate} · {session.calendarTitle ?? 'University Official Calendar'}
          </p>
        </div>

        {session.editable && (
          <Link
            to={`/admin/academic-sessions/${session.id}/edit`}
            className={cn(buttonVariants({ variant: 'primary' }), 'self-start sm:self-auto')}
          >
            <Pencil className="size-4" aria-hidden="true" />
            Edit Session
          </Link>
        )}
      </div>

      {/* 4 KPI Cards */}
      <section aria-label="Session overview metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <Card key={card.label} as="article" className="p-5">
            <p className="text-xs font-medium text-ink-muted">{card.label}</p>
            <p className="mt-1.5 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
              {card.value}
            </p>
          </Card>
        ))}
      </section>

      {/* Configured Semesters Table */}
      <Card className="overflow-hidden" aria-labelledby="configured-semesters-title">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 id="configured-semesters-title" className="text-base font-semibold text-ink">
            Configured Semesters
          </h2>
          {session.progressLabel && (
            <span className="text-xs font-medium text-ink-muted tabular">{session.progressLabel}</span>
          )}
        </div>

        {configuredSemesters.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            Detailed semester windows for this session will appear here once configured.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Semester
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Term Dates
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Registration Window
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Final Exams
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {configuredSemesters.map((semester) => (
                  <tr key={semester.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-4 font-semibold text-ink">{semester.name}</td>
                    <td className="px-4 py-4 text-ink-muted tabular">{semester.termDates}</td>
                    <td className="px-4 py-4 text-ink-muted tabular">{semester.registrationWindow}</td>
                    <td className="px-4 py-4 text-ink-muted tabular">{semester.finalExams}</td>
                    <td className="px-6 py-4">
                      <Badge tone={SEMESTER_STATUS_TONES[semester.status] ?? 'neutral'}>{semester.status}</Badge>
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

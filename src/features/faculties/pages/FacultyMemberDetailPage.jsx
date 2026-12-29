import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Users } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { MOCK_DEPARTMENT_FACULTY, WORKLOAD_STATUS_TONES } from '../data/departmentFaculty.mock';

const STATUS_LABELS = {
  Optimal: 'Optimal Load',
  Overloaded: 'Overloaded',
  Available: 'Available',
};

const LOAD_BAR_COLORS = {
  Optimal: 'bg-success',
  Overloaded: 'bg-warning',
  Available: 'bg-primary',
};

const ACTIVITY_DOT_TONES = {
  success: 'bg-success',
  primary: 'bg-primary',
  warning: 'bg-warning',
};

function getInitials(name = '') {
  const parts = name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function FacultyMemberDetailPage() {
  const { memberId } = useParams();
  const { term } = useOutletContext();
  const member = MOCK_DEPARTMENT_FACULTY.find((item) => item.id === memberId);

  if (!member) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={Users}
            title="Faculty member not found"
            description="The requested faculty member profile could not be found in this preview dataset."
            action={
              <Link to="/chair/faculty" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Faculty Directory
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const percent = Math.round((member.currentLoad / Math.max(member.maxLoad, 1)) * 100);
  const clampedWidth = Math.min(100, percent);
  const remaining = member.maxLoad - member.currentLoad;
  const assignedCourses = member.assignedCourses ?? [];
  const activities = member.activities ?? [];

  let loadSummary = 'At departmental maximum teaching load.';
  if (remaining > 0) {
    loadSummary = `${remaining} Credit ${remaining === 1 ? 'Hour' : 'Hours'} remaining before reaching departmental maximum load.`;
  } else if (remaining < 0) {
    const excess = Math.abs(remaining);
    loadSummary = `${excess} Credit ${excess === 1 ? 'Hour' : 'Hours'} above departmental maximum load.`;
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white dark:bg-primary dark:text-on-primary">
            {getInitials(member.name)}
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{member.name}</h1>
              <Badge tone={WORKLOAD_STATUS_TONES[member.status] ?? 'neutral'}>
                {STATUS_LABELS[member.status] ?? member.status}
              </Badge>
            </div>
            <p className="mt-0.5 text-[13px] text-ink-muted">
              {member.rank} · {member.specialization} · {member.email}
            </p>
          </div>
        </div>

        <Link
          to={`/chair/faculty/${member.id}/edit`}
          className={cn(buttonVariants({ variant: 'primary' }), 'self-start sm:self-auto')}
        >
          <Pencil className="size-4" aria-hidden="true" />
          Edit Faculty
        </Link>
      </div>

      {/* Row 1: Teaching Capacity & Workload + Availability & Shift Preferences */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6" aria-labelledby="member-capacity-title">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="member-capacity-title" className="text-base font-semibold text-ink">
              Teaching Capacity &amp; Workload
            </h2>
            <span className="text-xs font-semibold text-primary tabular">
              {member.currentLoad} / {member.maxLoad} Cr Hrs ({percent}%)
            </span>
          </div>

          <div
            className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-chart-track"
            role="meter"
            aria-label="Teaching load percentage"
            aria-valuemin={0}
            aria-valuemax={member.maxLoad}
            aria-valuenow={member.currentLoad}
          >
            <div
              className={cn('h-full rounded-full', LOAD_BAR_COLORS[member.status] ?? 'bg-primary')}
              style={{ width: `${clampedWidth}%` }}
            />
          </div>

          <p className="mt-3 text-xs leading-5 text-ink-muted tabular">{loadSummary}</p>
        </Card>

        <Card className="p-6" aria-labelledby="member-availability-title">
          <h2 id="member-availability-title" className="text-base font-semibold text-ink">
            Availability &amp; Shift Preferences
          </h2>

          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-ink-muted">Preferred Shift</dt>
              <dd className="mt-1 text-sm font-semibold text-ink tabular">
                {member.shiftSummary ?? member.shiftOption ?? member.shift}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">Available Days</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {(member.availableDays ?? []).join(', ') || 'Not specified'}
              </dd>
            </div>
          </dl>
        </Card>
      </div>

      {/* Row 2: Assigned Courses & Workload */}
      <Card className="overflow-hidden" aria-labelledby="member-courses-title">
        <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 id="member-courses-title" className="text-base font-semibold text-ink">
            Assigned Courses &amp; Workload
          </h2>
          <span className="text-xs font-medium text-ink-muted tabular">{term?.label ?? 'Fall 2026'}</span>
        </div>

        {assignedCourses.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            Assigned course sections for this term will appear here once connected to the backend.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Course
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Schedule
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Credits
                  </th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">
                    Students
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {assignedCourses.map((course) => (
                  <tr key={course.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-medium text-ink">{course.name}</td>
                    <td className="px-4 py-3.5 text-ink-muted tabular">{course.schedule}</td>
                    <td className="px-4 py-3.5 text-right font-medium text-ink tabular">{course.credits}</td>
                    <td className="px-6 py-3.5 text-right font-medium text-ink tabular">{course.students}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Row 3: Faculty Activity History */}
      <Card className="p-6" aria-labelledby="member-activity-title">
        <h2 id="member-activity-title" className="text-base font-semibold text-ink">
          Faculty Activity History
        </h2>

        {activities.length === 0 ? (
          <p className="mt-4 text-[13px] text-ink-muted">No recent activity recorded for this faculty member.</p>
        ) : (
          <ol className="mt-3 divide-y divide-line">
            {activities.map((activity) => (
              <li key={activity.id} className="flex items-start gap-3 py-3.5 last:pb-0">
                <span
                  className={cn(
                    'mt-1.5 size-2 shrink-0 rounded-full',
                    ACTIVITY_DOT_TONES[activity.tone] ?? ACTIVITY_DOT_TONES.primary,
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[13px] leading-5 text-ink">{activity.text}</p>
                  <p className="mt-0.5 text-xs text-ink-muted tabular">{activity.time}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Card>
    </div>
  );
}

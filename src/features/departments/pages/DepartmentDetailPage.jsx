import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Layers, Pencil, UserCheck } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { DEPARTMENT_STATUS_TONES, MOCK_DEPARTMENTS } from '../data/departments.mock';

const numberFormat = new Intl.NumberFormat('en-US');

const ACTIVITY_DOT_TONES = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  ai: 'bg-ai',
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

function getShortCode(dept) {
  if (dept.shortCode) return dept.shortCode;
  const suffix = dept.code?.split('-')[1];
  return suffix ? suffix.slice(0, 3).toUpperCase() : dept.name.slice(0, 2).toUpperCase();
}

export default function DepartmentDetailPage() {
  const { departmentId } = useParams();
  const department = MOCK_DEPARTMENTS.find((item) => item.id === departmentId);

  if (!department) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={Layers}
            title="Department not found"
            description="The requested department record could not be found in this preview dataset."
            action={
              <Link to="/admin/departments" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Department Management
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const displayTitle = department.fullName ?? `Department of ${department.name}`;
  const metrics = department.metrics;
  const programs = department.programs ?? [];
  const facultyMembers = department.facultyMembers ?? [];
  const activities = department.activities ?? [];
  const totalFacultyStaff = department.facultyMembersCount ?? facultyMembers.length;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary-container text-sm font-bold text-on-primary-container"
          >
            {getShortCode(department)}
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{displayTitle}</h1>
              <Badge tone={DEPARTMENT_STATUS_TONES[department.status] ?? 'neutral'}>{department.status}</Badge>
            </div>
            <p className="mt-0.5 text-[13px] text-ink-muted tabular">
              {department.code} · Parent Faculty:{' '}
              {department.facultyId ? (
                <Link
                  to={`/admin/faculties/${department.facultyId}`}
                  className="font-medium text-primary hover:underline"
                >
                  {department.faculty}
                </Link>
              ) : (
                <span className="font-medium text-ink">{department.faculty}</span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/admin/departments/${department.id}/leadership`}
            className={buttonVariants({ variant: 'secondary' })}
          >
            <UserCheck className="size-4" aria-hidden="true" />
            Assign Leadership
          </Link>
          <Link
            to={`/admin/departments/${department.id}/edit`}
            className={buttonVariants({ variant: 'primary' })}
          >
            <Pencil className="size-4" aria-hidden="true" />
            Edit Department
          </Link>
        </div>
      </div>

      {/* Row 1: 4 KPI Cards */}
      <section aria-label="Department enrollment and outcomes" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card as="article" className="p-4">
          <p className="text-[13px] font-medium text-ink-muted">Total Enrolled Students</p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {metrics ? numberFormat.format(metrics.totalEnrolled) : '—'}
          </p>
          {metrics?.enrolledDelta ? (
            <Badge tone="success" className="mt-1.5">
              {metrics.enrolledDelta}
            </Badge>
          ) : (
            <p className="mt-1.5 text-xs text-ink-muted">No term trend available</p>
          )}
        </Card>

        <Card as="article" className="p-4">
          <p className="text-[13px] font-medium text-ink-muted">Undergraduate</p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {metrics ? numberFormat.format(metrics.undergraduate) : '—'}
          </p>
          <p className="mt-1.5 text-xs text-ink-muted">{metrics?.undergraduateNote ?? 'Undergraduate tracks'}</p>
        </Card>

        <Card as="article" className="p-4">
          <p className="text-[13px] font-medium text-ink-muted">Graduate &amp; Ph.D.</p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {metrics ? numberFormat.format(metrics.graduate) : '—'}
          </p>
          <p className="mt-1.5 text-xs text-ink-muted">{metrics?.graduateNote ?? 'Graduate tracks'}</p>
        </Card>

        <Card as="article" className="p-4">
          <p className="text-[13px] font-medium text-ink-muted">4-Year Graduation Rate</p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">
            {metrics?.graduationRate ?? '—'}
          </p>
          <p className="mt-1.5 text-xs text-ink-muted tabular">
            {metrics?.graduationNote ?? `${totalFacultyStaff} Faculty Members`}
          </p>
        </Card>
      </section>

      {/* Row 2: Department Overview + Chairperson Information */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
        <Card className="flex flex-col justify-between p-6" aria-labelledby="department-overview-title">
          <div>
            <h2 id="department-overview-title" className="text-base font-semibold text-ink">
              Department Overview
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              {department.description ?? 'No overview description recorded for this department yet.'}
            </p>
          </div>

          <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-muted">Parent Faculty</dt>
              <dd className="mt-1 truncate text-sm font-semibold text-ink">{department.faculty}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-muted">Office Location</dt>
              <dd className="mt-1 truncate text-sm font-semibold text-ink">{department.officeLocation ?? '—'}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-muted">Contact Email</dt>
              <dd
                title={department.email ?? undefined}
                className="mt-1 truncate text-sm font-semibold text-ink"
              >
                {department.email ?? '—'}
              </dd>
            </div>
          </dl>
        </Card>

        <Card className="flex flex-col justify-between p-6" aria-labelledby="chairperson-info-title">
          <div>
            <h2 id="chairperson-info-title" className="text-base font-semibold text-ink">
              Chairperson Information
            </h2>

            {department.chairperson ? (
              <div className="mt-4 flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white dark:bg-primary dark:text-on-primary">
                  {getInitials(department.chairperson)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{department.chairperson}</p>
                  <p className="text-xs leading-4 text-ink-muted">
                    {department.chairpersonTitle ?? 'Department Chairperson'}
                  </p>
                  {department.chairpersonSince && (
                    <p className="text-xs leading-4 text-ink-muted tabular">· Since {department.chairpersonSince}</p>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-ink-muted">No chairperson is currently assigned to this department.</p>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4 text-xs">
            <span className="truncate text-ink-muted">{department.chairpersonEmail ?? 'No email on file'}</span>
            <Link
              to={`/admin/departments/${department.id}/leadership`}
              className="shrink-0 font-medium text-primary hover:underline"
            >
              Change
            </Link>
          </div>
        </Card>
      </div>

      {/* Row 3: Department Programs + Faculty Members */}
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="overflow-hidden" aria-labelledby="department-programs-title">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
            <h2 id="department-programs-title" className="text-base font-semibold text-ink">
              Department Programs
            </h2>
            <span className="text-xs font-medium text-ink-muted tabular">
              {department.programsCount} Active Programs
            </span>
          </div>

          {programs.length === 0 ? (
            <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
              Program enrollment records will appear here once connected to the backend.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Program
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Level
                    </th>
                    <th scope="col" className="px-6 py-3 text-right font-semibold">
                      Enrolled
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {programs.map((program) => (
                    <tr key={program.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-6 py-3.5 font-medium text-ink">{program.name}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{program.level}</td>
                      <td className="px-6 py-3.5 text-right text-ink tabular">
                        {numberFormat.format(program.enrolled)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card className="overflow-hidden" aria-labelledby="department-faculty-title">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
            <h2 id="department-faculty-title" className="text-base font-semibold text-ink">
              Faculty Members
            </h2>
            <span className="text-xs font-medium text-ink-muted tabular">
              Showing {facultyMembers.length} of {totalFacultyStaff}
            </span>
          </div>

          {facultyMembers.length === 0 ? (
            <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
              Faculty roster records will appear here once connected to the backend.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left">
                <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Name
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Rank
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Specialization
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line border-t border-line text-[13px]">
                  {facultyMembers.map((member) => (
                    <tr key={member.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-6 py-3.5 font-medium text-ink">{member.name}</td>
                      <td className="px-4 py-3.5 text-ink-muted">{member.rank}</td>
                      <td className="px-6 py-3.5 text-ink-muted">{member.specialization}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Row 4: Activity History */}
      <Card className="p-6" aria-labelledby="department-activity-title">
        <h2 id="department-activity-title" className="text-base font-semibold text-ink">
          Activity History
        </h2>

        {activities.length === 0 ? (
          <p className="mt-4 text-[13px] text-ink-muted">No recent activity recorded for this department.</p>
        ) : (
          <ol className="mt-3 divide-y divide-line">
            {activities.map((activity) => (
              <li key={activity.id} className="flex items-start gap-3 py-3 last:pb-0">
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

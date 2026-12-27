import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, Layers, Pencil } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { FACULTY_STATUS_TONES, MOCK_FACULTIES } from '../data/faculties.mock';

const numberFormat = new Intl.NumberFormat('en-US');

const DEPARTMENT_STATUS_TONES = {
  Active: 'success',
  Onboarding: 'primary',
  Inactive: 'neutral',
};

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

export default function FacultyDetailPage() {
  const { facultyId } = useParams();
  const faculty = MOCK_FACULTIES.find((item) => item.id === facultyId);

  if (!faculty) {
    return (
      <div className="mx-auto max-w-[1600px]">
        <Card>
          <EmptyState
            icon={Building2}
            title="Faculty not found"
            description="The requested faculty record could not be found in this preview dataset."
            action={
              <Link to="/admin/faculties" className={buttonVariants({ variant: 'secondary' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Faculty Management
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  const associatedDepartments = faculty.associatedDepartments ?? [];
  const recentActivities = faculty.recentActivities ?? [];
  const academicInfo = faculty.academicInfo ?? {
    activeTerm: 'Fall 2026',
    accreditationBody: 'Institutional Review',
    maxFacultyLoad: '15 Credit Hrs / Term',
  };

  const overviewMetrics = [
    { label: 'Departments', value: numberFormat.format(faculty.departmentsCount) },
    {
      label: 'Faculty Staff',
      value: faculty.facultyStaffCount != null ? numberFormat.format(faculty.facultyStaffCount) : '—',
    },
    {
      label: 'Enrolled Students',
      value: faculty.enrolledStudentsCount != null ? numberFormat.format(faculty.enrolledStudentsCount) : '—',
    },
    {
      label: 'Degree Programs',
      value: faculty.degreeProgramsCount != null ? numberFormat.format(faculty.degreeProgramsCount) : '—',
    },
  ];

  const subtitleParts = [
    `Code: ${faculty.code}`,
    faculty.campus,
    faculty.accreditedThrough ? `Accredited through ${faculty.accreditedThrough}` : `Est. ${faculty.establishedYear}`,
  ];

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <Link
            to="/admin/faculties"
            aria-label="Back to Faculty Management"
            className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 hover:bg-surface-elevated hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{faculty.name}</h1>
              <Badge tone={FACULTY_STATUS_TONES[faculty.status] ?? 'neutral'}>{faculty.status}</Badge>
            </div>
            <p className="mt-0.5 text-[13px] text-ink-muted tabular">{subtitleParts.join(' · ')}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to={`/admin/faculties/${faculty.id}/edit`} className={buttonVariants({ variant: 'secondary' })}>
            <Pencil className="size-4" aria-hidden="true" />
            Edit Faculty
          </Link>
          <Link to="/admin/departments" className={buttonVariants({ variant: 'primary' })}>
            <Layers className="size-4" aria-hidden="true" />
            Manage Departments
          </Link>
        </div>
      </div>

      {/* Row 1: Faculty Overview + Assigned Dean */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
        <Card className="flex flex-col justify-between p-6" aria-labelledby="faculty-overview-title">
          <div>
            <h2 id="faculty-overview-title" className="text-base font-semibold text-ink">
              Faculty Overview
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              {faculty.description || 'No overview description recorded for this faculty yet.'}
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
            {overviewMetrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs font-medium text-ink-muted">{metric.label}</dt>
                <dd className="mt-1 text-xl font-semibold text-ink tabular">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card className="flex flex-col justify-between p-6" aria-labelledby="assigned-dean-title">
          <div>
            <h2 id="assigned-dean-title" className="text-base font-semibold text-ink">
              Assigned Dean
            </h2>

            <div className="mt-4 flex items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white dark:bg-primary dark:text-on-primary">
                {getInitials(faculty.dean)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{faculty.dean}</p>
                <p className="text-xs leading-4 text-ink-muted">{faculty.deanTitle ?? 'Faculty Dean'}</p>
                {faculty.deanSince && (
                  <p className="text-xs leading-4 text-ink-muted tabular">· Since {faculty.deanSince}</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-1 border-t border-line pt-4 text-xs text-ink-muted">
            {faculty.email && <p className="truncate">{faculty.email}</p>}
            {faculty.officeLocation && <p className="truncate">{faculty.officeLocation}</p>}
          </div>
        </Card>
      </div>

      {/* Row 2: Associated Departments */}
      <Card className="overflow-hidden" aria-labelledby="associated-departments-title">
        <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
          <h2 id="associated-departments-title" className="text-base font-semibold text-ink">
            Associated Departments
          </h2>
          <span className="text-xs font-medium text-ink-muted tabular">
            Showing {associatedDepartments.length} of {faculty.departmentsCount}
          </span>
        </div>

        {associatedDepartments.length === 0 ? (
          <p className="px-6 py-8 text-center text-[13px] text-ink-muted">
            Department records for this faculty will appear here once connected to the backend.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Department
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Chairperson
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Students
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {associatedDepartments.map((dept) => (
                  <tr key={dept.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-medium text-ink">{dept.name}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{dept.chairperson}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{numberFormat.format(dept.students)}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={DEPARTMENT_STATUS_TONES[dept.status] ?? 'neutral'}>{dept.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Row 3: Academic Information + Recent Activities */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Card className="p-6" aria-labelledby="academic-info-title">
          <h2 id="academic-info-title" className="text-base font-semibold text-ink">
            Academic Information
          </h2>

          <dl className="mt-3 divide-y divide-line text-[13px]">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-ink-muted">Active Term</dt>
              <dd className="text-right font-semibold text-ink tabular">{academicInfo.activeTerm}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-ink-muted">Accreditation Body</dt>
              <dd className="text-right font-semibold text-ink">{academicInfo.accreditationBody}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3 pb-0">
              <dt className="text-ink-muted">Max Faculty Load</dt>
              <dd className="text-right font-semibold text-ink tabular">{academicInfo.maxFacultyLoad}</dd>
            </div>
          </dl>
        </Card>

        <Card className="p-6" aria-labelledby="faculty-activities-title">
          <h2 id="faculty-activities-title" className="text-base font-semibold text-ink">
            Recent Activities
          </h2>

          {recentActivities.length === 0 ? (
            <p className="mt-4 text-[13px] text-ink-muted">No recent activity recorded for this faculty.</p>
          ) : (
            <ol className="mt-3 divide-y divide-line">
              {recentActivities.map((activity) => (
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
    </div>
  );
}

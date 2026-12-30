import { Link } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import ExaminationSubNav from '../components/ExaminationSubNav';
import { MOCK_EXAM_DETAIL } from '../data/examinations.mock';

export default function ExaminationDetailPage() {
  const exam = MOCK_EXAM_DETAIL;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="primary">{exam.status}</Badge>
            <span className="text-xs font-medium text-ink-muted">Exam ID: {exam.id}</span>
          </div>
          <h1 className="mt-1.5 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{exam.title}</h1>
          <p className="mt-0.5 text-sm text-ink-muted">{exam.subtitle}</p>
        </div>

        <Link
          to="/chair/examinations/create"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-btn border border-line bg-surface px-4 text-[13px] font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
        >
          <Pencil className="size-3.5" aria-hidden="true" />
          <span>Edit Examination</span>
        </Link>
      </div>

      {/* Sub-navigation */}
      <ExaminationSubNav active="details" />

      {/* 3 Info Cards */}
      <section aria-label="Examination overview" className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5">
          <h2 className="text-[15px] font-semibold text-ink">Examination Information</h2>
          <dl className="mt-4 space-y-2.5 text-[13px]">
            {exam.info.map((item) => (
              <div key={item.label} className="grid grid-cols-[120px_1fr] gap-2">
                <dt className="text-ink-muted">{item.label}</dt>
                <dd className="font-semibold text-ink tabular">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card className="p-5">
          <h2 className="text-[15px] font-semibold text-ink">Schedule</h2>
          <dl className="mt-4 space-y-2.5 text-[13px]">
            {exam.schedule.map((item) => (
              <div key={item.label} className="grid grid-cols-[120px_1fr] gap-2">
                <dt className="text-ink-muted">{item.label}</dt>
                <dd className="font-semibold text-ink tabular">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card className="flex flex-col justify-between p-5">
          <div>
            <h2 className="text-[15px] font-semibold text-ink">Results Progress</h2>
            <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">{exam.progressNote}</p>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">Graded Scripts</span>
                <span className="font-semibold text-ink tabular">{exam.gradedScripts}</span>
              </div>
              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-chart-track"
                role="meter"
                aria-label="Graded scripts"
                aria-valuemin={0}
                aria-valuemax={38}
                aria-valuenow={0}
              >
                <div className="h-full w-0 rounded-full bg-primary" />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <Badge tone="neutral">{exam.progressBadge}</Badge>
          </div>
        </Card>
      </section>

      {/* Faculty Responsibilities Card */}
      <Card className="overflow-hidden" aria-labelledby="faculty-resp-heading">
        <div className="border-b border-line px-6 py-4">
          <h2 id="faculty-resp-heading" className="text-base font-semibold text-ink">
            Faculty Responsibilities
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Faculty Member
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Role
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Assignment
                </th>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {exam.facultyResponsibilities.map((row) => (
                <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-3.5 font-semibold text-ink">{row.name}</td>
                  <td className="px-4 py-3.5 text-ink">{row.role}</td>
                  <td className="px-4 py-3.5 text-ink-muted tabular">{row.assignment}</td>
                  <td className="px-6 py-3.5">
                    <Badge tone="success">{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Associated Students Card */}
      <Card className="overflow-hidden" aria-labelledby="associated-students-heading">
        <div className="border-b border-line px-6 py-4">
          <h2 id="associated-students-heading" className="text-base font-semibold text-ink">
            Associated Students ({exam.enrolledCount} Enrolled)
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted">Seating allocation and attendance eligibility</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Roll Number
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Student Name
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Seat No.
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Attendance %
                </th>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Eligibility
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {exam.associatedStudents.map((student) => {
                const isEligible = student.eligibility === 'Eligible';
                return (
                  <tr key={student.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink tabular">{student.rollNo}</td>
                    <td className="px-4 py-3.5 font-semibold text-ink">{student.name}</td>
                    <td className="px-4 py-3.5 text-ink-muted tabular">{student.seatNo}</td>
                    <td
                      className={cn(
                        'px-4 py-3.5 font-medium tabular',
                        isEligible ? 'text-ink' : 'font-semibold text-danger',
                      )}
                    >
                      {student.attendance.toFixed(1)}%
                    </td>
                    <td className="px-6 py-3.5">
                      <Badge tone={isEligible ? 'success' : 'danger'}>{student.eligibility}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

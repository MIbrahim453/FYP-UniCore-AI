import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Sparkles, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import { MOCK_UNASSIGNED_COURSES } from '../data/allocation.mock';

const RANKED_COMPARISON_LECTURERS = [
  {
    id: 'lec-mercer',
    rank: '#1',
    rankTone: 'ai',
    name: 'Dr. Alan Mercer',
    expertise: 'Exact: Compiler Design',
    availability: 'Mon–Thu (08:00–16:00)',
    shiftLabel: 'Morning Match',
    shiftTone: 'success',
    workloadSummary: '9 / 15 Cr · 6 free',
    explanation: {
      expertise: 'Exact match in Compiler Design & Formal Languages (taught CS-301 in Fall 2024 & Fall 2025).',
      availability: 'Available Mon–Thu 08:00–16:00; matches Morning core schedule.',
      workload: 'Current load 9/15 Cr Hrs (60%). Assigning CS-301 brings load to 12/15 Cr Hrs (80% optimal).',
      capacity: 'Eligible: 6 Cr Hrs remaining below Chairman-approved 15 Cr Hr cap.',
      conflict: 'No schedule or capacity conflicts detected.',
    },
  },
  {
    id: 'lec-chen',
    rank: '#2',
    rankTone: 'primary',
    name: 'Dr. Sofia Chen',
    expertise: 'Adjacent: Systems / OS',
    availability: 'Mon–Fri (09:00–17:00)',
    shiftLabel: 'Flexible Match',
    shiftTone: 'success',
    workloadSummary: '6 / 12 Cr · 6 free',
    explanation: {
      expertise: 'Adjacent expertise in Operating Systems and Distributed Systems; has not taught CS-301 recently.',
      availability: 'Available Mon–Fri 09:00–17:00; compatible with Morning or Afternoon shifts.',
      workload: 'Current load 6/12 Cr Hrs (50%). Assigning CS-301 brings load to 9/12 Cr Hrs (75% optimal).',
      capacity: 'Eligible: 6 Cr Hrs remaining below Chairman-approved 12 Cr Hr cap.',
      conflict: 'Advisory: Primary top match for CS-330 Operating Systems.',
    },
  },
  {
    id: 'lec-oconnor',
    rank: '#3',
    rankTone: 'neutral',
    name: "Prof. Liam O'Connor",
    expertise: 'Partial: Software Eng.',
    availability: 'Tue–Fri (12:00–18:00)',
    shiftLabel: 'Afternoon Only',
    shiftTone: 'warning',
    workloadSummary: '6 / 12 Cr · 6 free',
    explanation: {
      expertise: 'Partial overlap in software engineering fundamentals; primary specialization is HCI & UX.',
      availability: 'Available Tue–Fri 12:00–18:00; does not match Morning core shift.',
      workload: 'Current load 6/12 Cr Hrs (50%). Assigning CS-301 brings load to 9/12 Cr Hrs (75%).',
      capacity: 'Eligible: 6 Cr Hrs remaining below Chairman-approved 12 Cr Hr cap.',
      conflict: 'Shift mismatch warning: CS-301 is scheduled in Morning shift.',
    },
  },
];

const EXCLUDED_LECTURERS = [
  {
    id: 'ex-1',
    tone: 'danger',
    title: 'Dr. Nadia Farouk — Excluded (At Approved Capacity)',
    detail: '15 / 15 Cr Hrs assigned; cannot exceed Chairman-approved cap.',
  },
  {
    id: 'ex-2',
    tone: 'warning',
    title: 'Dr. Tariq Raza — Unavailable (Sabbatical)',
    detail: 'On approved research leave for Fall 2026.',
  },
];

export default function LecturerComparisonPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(RANKED_COMPARISON_LECTURERS[0].id);

  const course = MOCK_UNASSIGNED_COURSES.find((item) => item.id === courseId) ?? MOCK_UNASSIGNED_COURSES[0];
  const selectedLecturer =
    RANKED_COMPARISON_LECTURERS.find((item) => item.id === selectedId) ?? RANKED_COMPARISON_LECTURERS[0];

  const handleSelectLecturer = () => {
    toast.info(`Selected ${selectedLecturer.name} for ${course.code}`, {
      description: 'Returning to AI Course Allocation overview (API not connected yet).',
    });
    navigate('/chair/allocation');
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Top Banner Card */}
      <Card className="p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="ai">
                <Sparkles className="size-3.5" aria-hidden="true" />
                AI Comparison
              </Badge>
              <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{course.name}</h1>
            </div>
            <p className="mt-1.5 text-xs text-ink-muted tabular">
              <strong className="font-semibold text-ink">Code:</strong> {course.code} &nbsp;·&nbsp;{' '}
              <strong className="font-semibold text-ink">Credits:</strong> {course.creditDisplay} &nbsp;·&nbsp;{' '}
              <strong className="font-semibold text-ink">Semester:</strong> Semester 5 (Fall 2026)
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              <strong className="font-semibold text-ink">Type:</strong> {course.type} · {course.classification} · Morning Shift
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
            <Link to="/chair/allocation" className={buttonVariants({ variant: 'secondary', size: 'sm' })}>
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Return to Overview
            </Link>
            <Button
              size="sm"
              onClick={() => navigate('/chair/allocation')}
              className="bg-navy text-white hover:bg-navy-2 dark:bg-primary dark:text-on-primary"
            >
              <UserCheck className="size-3.5" aria-hidden="true" />
              Assign Manually
            </Button>
          </div>
        </div>
      </Card>

      {/* Main Split: Ranked Eligible Lecturers + AI Explanation Panel */}
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        {/* Left Card */}
        <Card className="overflow-hidden" aria-labelledby="ranked-lecturers-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-6 py-4">
            <div>
              <h2 id="ranked-lecturers-title" className="text-base font-semibold text-ink">
                Ranked Eligible Lecturers
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                3 eligible DEPT-CS lecturers evaluated across 5 transparent criteria.
              </p>
            </div>
            <Badge tone="primary">Capacity Verified</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Lecturer
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Expertise &amp; Availability
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Shift
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Workload / Rem.
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {RANKED_COMPARISON_LECTURERS.map((lecturer) => {
                  const isSelected = lecturer.id === selectedLecturer.id;
                  return (
                    <tr
                      key={lecturer.id}
                      onClick={() => setSelectedId(lecturer.id)}
                      className={cn(
                        'cursor-pointer transition-colors duration-100',
                        isSelected ? 'bg-ai-container/40' : 'hover:bg-surface-elevated/60',
                      )}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <Badge tone={lecturer.rankTone}>{lecturer.rank}</Badge>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedId(lecturer.id);
                            }}
                            aria-pressed={isSelected}
                            className="text-left font-semibold text-ink hover:underline"
                          >
                            {lecturer.name}
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-ink">{lecturer.expertise}</p>
                        <p className="mt-0.5 text-xs text-ink-muted tabular">{lecturer.availability}</p>
                      </td>
                      <td className="px-4 py-4">
                        <Badge tone={lecturer.shiftTone}>{lecturer.shiftLabel}</Badge>
                      </td>
                      <td className="px-5 py-4 font-medium text-ink tabular">{lecturer.workloadSummary}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Unsuitable & Excluded Candidates */}
          <div className="border-t border-line p-6">
            <h3 className="text-sm font-semibold text-ink">Unsuitable &amp; Excluded Candidates</h3>

            <ul className="mt-3 space-y-2.5">
              {EXCLUDED_LECTURERS.map((item) => (
                <li
                  key={item.id}
                  className={cn(
                    'rounded-lg border px-4 py-3 text-xs leading-5',
                    item.tone === 'danger'
                      ? 'border-danger/25 bg-danger-container text-on-danger-container'
                      : 'border-warning/25 bg-warning-container text-on-warning-container',
                  )}
                >
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-0.5 opacity-90">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Right Sticky Card: AI Explanation Panel */}
        <Card className="border-ai/40 p-6 xl:sticky xl:top-[92px]" aria-labelledby="ai-explanation-title">
          <Badge tone="ai">AI Explanation Panel</Badge>
          <h2 id="ai-explanation-title" className="mt-2.5 text-lg font-semibold text-ink">
            {selectedLecturer.name}
          </h2>

          <div className="mt-4 space-y-3 text-xs leading-5">
            <div className="rounded-lg border border-line bg-surface-elevated p-3.5">
              <p className="font-semibold text-ink-muted">Relevant Subject Expertise</p>
              <p className="mt-1 text-ink">{selectedLecturer.explanation.expertise}</p>
            </div>

            <div className="rounded-lg border border-line bg-surface-elevated p-3.5">
              <p className="font-semibold text-ink-muted">Availability Compatibility</p>
              <p className="mt-1 text-ink">{selectedLecturer.explanation.availability}</p>
            </div>

            <div className="rounded-lg border border-line bg-surface-elevated p-3.5">
              <p className="font-semibold text-ink-muted">Workload Balance</p>
              <p className="mt-1 text-ink tabular">{selectedLecturer.explanation.workload}</p>
            </div>

            <div className="rounded-lg border border-line bg-surface-elevated p-3.5">
              <p className="font-semibold text-ink-muted">Capacity Eligibility</p>
              <p className="mt-1 text-ink tabular">{selectedLecturer.explanation.capacity}</p>
            </div>

            <div className="rounded-lg border border-ai/25 bg-ai-container p-3.5 text-on-ai-container">
              <p className="font-semibold">Conflict &amp; Advisory Check</p>
              <p className="mt-1">{selectedLecturer.explanation.conflict}</p>
            </div>
          </div>

          <Button onClick={handleSelectLecturer} className="mt-5 w-full">
            Select Lecturer for {course.code}
          </Button>
        </Card>
      </div>
    </div>
  );
}

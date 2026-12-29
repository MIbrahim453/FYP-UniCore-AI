import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, SearchX } from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import ResultsSubNav from '../components/ResultsSubNav';
import {
  MARKS_ENTRY_COURSES,
  MARKS_ENTRY_EXAM_TYPES,
  MARKS_ENTRY_SEMESTERS,
  MARKS_ENTRY_SESSIONS,
  MOCK_MARKS_ROSTER,
} from '../data/results.mock';

const INITIAL_MARKS_MAP = Object.fromEntries(MOCK_MARKS_ROSTER.map((s) => [s.id, s.initialMarks]));

const selectClass =
  'h-9 w-full appearance-none rounded-btn border border-line bg-surface-elevated pl-3 pr-8 text-[13px] font-medium text-ink transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';

function validateMark(rawValue, maxMarks) {
  const trimmed = String(rawValue ?? '').trim();
  if (trimmed === '') {
    return { status: 'Pending Entry', tone: 'warning', state: 'pending' };
  }
  const num = Number(trimmed);
  if (Number.isNaN(num)) {
    return { status: 'Invalid Input', tone: 'danger', state: 'error' };
  }
  if (num < 0) {
    return { status: 'Below Min (0)', tone: 'danger', state: 'error' };
  }
  if (num > maxMarks) {
    return { status: `Exceeds Max (${maxMarks})`, tone: 'danger', state: 'error' };
  }
  return { status: 'Valid', tone: 'success', state: 'valid' };
}

export default function MarksEntryPage() {
  const [session, setSession] = useState(MARKS_ENTRY_SESSIONS[0]);
  const [semester, setSemester] = useState(MARKS_ENTRY_SEMESTERS[0]);
  const [course, setCourse] = useState(MARKS_ENTRY_COURSES[0]);
  const [examTypeLabel, setExamTypeLabel] = useState(MARKS_ENTRY_EXAM_TYPES[0].label);
  const [search, setSearch] = useState('');
  const [marksMap, setMarksMap] = useState(INITIAL_MARKS_MAP);

  const idPrefix = useId();
  const maxMarks = MARKS_ENTRY_EXAM_TYPES.find((e) => e.label === examTypeLabel)?.maxMarks ?? 100;

  const filteredRoster = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return MOCK_MARKS_ROSTER;
    return MOCK_MARKS_ROSTER.filter(
      (student) =>
        student.rollNo.toLowerCase().includes(query) || student.name.toLowerCase().includes(query),
    );
  }, [search]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Marks Entry</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Record and validate obtained marks against maximum thresholds for department courses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              toast.info('Draft saved locally', {
                description: 'Backend marks persistence API is not connected yet.',
              })
            }
          >
            Save Draft
          </Button>
          <Link
            to="/chair/results/summary"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
          >
            <span>View Result Summary</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <ResultsSubNav active="marks" />

      {/* 4-Filter Card */}
      <Card className="p-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <label htmlFor={`${idPrefix}-session`} className="mb-1.5 block text-xs font-semibold text-ink">
              Academic Session
            </label>
            <div className="relative">
              <select
                id={`${idPrefix}-session`}
                value={session}
                onChange={(event) => setSession(event.target.value)}
                className={selectClass}
              >
                {MARKS_ENTRY_SESSIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor={`${idPrefix}-semester`} className="mb-1.5 block text-xs font-semibold text-ink">
              Semester
            </label>
            <div className="relative">
              <select
                id={`${idPrefix}-semester`}
                value={semester}
                onChange={(event) => setSemester(event.target.value)}
                className={selectClass}
              >
                {MARKS_ENTRY_SEMESTERS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor={`${idPrefix}-course`} className="mb-1.5 block text-xs font-semibold text-ink">
              Course
            </label>
            <div className="relative">
              <select
                id={`${idPrefix}-course`}
                value={course}
                onChange={(event) => setCourse(event.target.value)}
                className={selectClass}
              >
                {MARKS_ENTRY_COURSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor={`${idPrefix}-exam-type`} className="mb-1.5 block text-xs font-semibold text-ink">
              Examination Type
            </label>
            <div className="relative">
              <select
                id={`${idPrefix}-exam-type`}
                value={examTypeLabel}
                onChange={(event) => setExamTypeLabel(event.target.value)}
                className={selectClass}
              >
                {MARKS_ENTRY_EXAM_TYPES.map((item) => (
                  <option key={item.label} value={item.label}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Card>

      {/* Student Marks Roster Card */}
      <Card className="overflow-hidden" aria-labelledby="marks-roster-heading">
        <div className="flex flex-col gap-3 border-b border-line px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="marks-roster-heading" className="text-base font-semibold text-ink">
              Student Marks Roster
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Enter obtained marks between 0 and {maxMarks}. Values are validated live.
            </p>
          </div>

          <div className="w-full sm:w-[240px]">
            <label htmlFor={`${idPrefix}-search`} className="sr-only">
              Search roll number or student
            </label>
            <input
              id={`${idPrefix}-search`}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search roll no. or student..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>
        </div>

        {filteredRoster.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No students match your search"
            description="Try a different roll number or student name."
            action={
              <Button variant="secondary" onClick={() => setSearch('')}>
                Clear search
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">Roll Number</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Student Name</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Obtained Marks</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Maximum Marks</th>
                  <th scope="col" className="px-6 py-3 font-semibold">Validation Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredRoster.map((student) => {
                  const rawValue = marksMap[student.id] ?? '';
                  const validation = validateMark(rawValue, maxMarks);
                  return (
                    <tr key={student.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                      <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink tabular">{student.rollNo}</td>
                      <td className="px-4 py-3.5 font-semibold text-ink">{student.name}</td>
                      <td className="px-4 py-3.5">
                        <input
                          type="number"
                          aria-label={`Obtained marks for ${student.name}`}
                          value={rawValue}
                          placeholder="—"
                          onChange={(event) =>
                            setMarksMap((prev) => ({ ...prev, [student.id]: event.target.value }))
                          }
                          className={cn(
                            'h-8 w-[92px] rounded-btn border bg-surface px-2.5 text-[13px] font-medium text-ink tabular transition-colors duration-100 focus:outline-none focus:ring-2',
                            validation.state === 'error'
                              ? 'border-danger focus:border-danger focus:ring-danger/25'
                              : validation.state === 'pending'
                                ? 'border-warning focus:border-warning focus:ring-warning/25'
                                : 'border-line focus:border-primary focus:ring-primary/25',
                          )}
                        />
                      </td>
                      <td className="px-4 py-3.5 text-ink tabular">{maxMarks}</td>
                      <td className="px-6 py-3.5">
                        <Badge tone={validation.tone}>{validation.status}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

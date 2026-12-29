import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import ExaminationSubNav from '../components/ExaminationSubNav';
import { EXAM_SCHEDULE_STATUS_TONES, MOCK_EXAM_SCHEDULE } from '../data/examinations.mock';

const SEMESTER_OPTIONS = ['Sem 3 (BS-CS)', 'Sem 5 (BS-CS)', 'Sem 7 (BS-CS)'];
const STATUS_OPTIONS = ['Scheduled', 'Pending Marks', 'Completed'];
const SESSION_OPTIONS = ['Fall 2026 (Current)', 'Spring 2026'];

export default function ExaminationSchedulePage() {
  const [search, setSearch] = useState('');
  const [semester, setSemester] = useState('all');
  const [status, setStatus] = useState('all');
  const [session, setSession] = useState('Fall 2026 (Current)');
  const searchId = useId();

  const filteredExams = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_EXAM_SCHEDULE.filter((exam) => {
      if (semester !== 'all' && exam.semester !== semester) return false;
      if (status !== 'all' && exam.status !== status) return false;
      if (session !== 'all' && exam.session !== session) return false;
      if (!query) return true;
      return (
        exam.name.toLowerCase().includes(query) ||
        exam.course.toLowerCase().includes(query) ||
        exam.room.toLowerCase().includes(query)
      );
    });
  }, [search, semester, status, session]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Examination Schedule</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Master timetable of scheduled, ongoing, and completed examinations in DEPT-CS.
          </p>
        </div>

        <Link
          to="/chair/examinations/create"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-btn bg-primary px-4 text-[13px] font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>Schedule Examination</span>
        </Link>
      </div>

      {/* Sub-navigation */}
      <ExaminationSubNav active="schedule" />

      {/* Filter Bar Card */}
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label htmlFor={searchId} className="sr-only">
              Search examination or course
            </label>
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search exam or course..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>

          <FilterSelect
            label="Filter by semester"
            value={semester}
            onChange={setSemester}
            options={SEMESTER_OPTIONS}
            placeholder="All Semesters"
            className="w-full"
          />

          <FilterSelect
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={STATUS_OPTIONS}
            placeholder="All Statuses"
            className="w-full"
          />

          <FilterSelect
            label="Filter by session"
            value={session}
            onChange={setSession}
            options={SESSION_OPTIONS}
            placeholder="All Sessions"
            className="w-full"
          />
        </div>
      </Card>

      {/* Schedule Table Card */}
      <Card className="overflow-hidden">
        {filteredExams.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No examinations match your filters"
            description="Adjust your search query or filter selections."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setSemester('all');
                  setStatus('all');
                  setSession('Fall 2026 (Current)');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Examination Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Course
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Semester
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Date
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Time
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Room
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredExams.map((exam) => (
                  <tr key={exam.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-3.5 font-semibold text-ink">
                      <Link to="/chair/examinations/details" className="hover:text-primary hover:underline">
                        {exam.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-ink">{exam.course}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{exam.semester}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{exam.date}</td>
                    <td className="px-4 py-3.5 text-ink tabular">{exam.time}</td>
                    <td className="px-4 py-3.5 text-ink">{exam.room}</td>
                    <td className="px-6 py-3.5">
                      <Badge tone={EXAM_SCHEDULE_STATUS_TONES[exam.status] ?? 'neutral'}>{exam.status}</Badge>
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

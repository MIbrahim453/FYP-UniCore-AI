import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import TimetableSubNav from '../components/TimetableSubNav';
import { MOCK_TIMETABLE_DIRECTORY } from '../data/timetable.mock';

const SESSION_OPTIONS = ['Fall 2026', 'Spring 2026'];
const PROGRAM_OPTIONS = ['BS Computer Science', 'MS Data Science'];
const SEMESTER_OPTIONS = ['Sem 1', 'Sem 3', 'Sem 5'];
const SHIFT_OPTIONS = ['Morning', 'Evening'];
const STATUS_OPTIONS = ['Conflicts', 'Published', 'Draft'];

export default function TimetableOverviewPage() {
  const [session, setSession] = useState('Fall 2026');
  const [program, setProgram] = useState('all');
  const [semester, setSemester] = useState('all');
  const [shift, setShift] = useState('all');
  const [status, setStatus] = useState('all');

  const filteredRows = useMemo(() => {
    return MOCK_TIMETABLE_DIRECTORY.filter((row) => {
      if (session !== 'all' && row.session !== session) return false;
      if (program !== 'all' && row.program !== program) return false;
      if (semester !== 'all' && row.semester !== semester) return false;
      if (shift !== 'all' && row.shift !== shift) return false;
      if (status !== 'all' && row.statusKey !== status) return false;
      return true;
    });
  }, [session, program, semester, shift, status]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Timetable Management</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Manage weekly schedules, room assignments, and conflict checks for Computer Science (DEPT-CS).
          </p>
        </div>

        <Link
          to="/chair/timetable/builder"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-btn bg-primary px-4 text-[13px] font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
        >
          <CalendarPlus className="size-4" aria-hidden="true" />
          <span>Create Timetable</span>
        </Link>
      </div>

      {/* Sub-navigation */}
      <TimetableSubNav active="overview" />

      {/* 5-Filter Card */}
      <Card className="p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <p className="mb-1.5 text-xs font-medium text-ink-muted">Academic Session</p>
            <FilterSelect
              label="Academic Session"
              value={session}
              onChange={setSession}
              options={SESSION_OPTIONS}
              placeholder="All Sessions"
              className="w-full"
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-ink-muted">Program</p>
            <FilterSelect
              label="Program"
              value={program}
              onChange={setProgram}
              options={PROGRAM_OPTIONS}
              placeholder="All Programs"
              className="w-full"
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-ink-muted">Semester</p>
            <FilterSelect
              label="Semester"
              value={semester}
              onChange={setSemester}
              options={SEMESTER_OPTIONS}
              placeholder="All Semesters"
              className="w-full"
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-ink-muted">Shift</p>
            <FilterSelect
              label="Shift"
              value={shift}
              onChange={setShift}
              options={SHIFT_OPTIONS}
              placeholder="Morning & Evening"
              className="w-full"
            />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-ink-muted">Status</p>
            <FilterSelect
              label="Status"
              value={status}
              onChange={setStatus}
              options={STATUS_OPTIONS}
              placeholder="All Statuses"
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Directory Table Card */}
      <Card className="overflow-hidden" aria-labelledby="timetable-directory-title">
        <div className="border-b border-line px-6 py-4">
          <h2 id="timetable-directory-title" className="text-base font-semibold text-ink">
            Existing Timetable Directory
          </h2>
        </div>

        {filteredRows.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No timetables match your filters"
            description="Reset one or more filters to view department schedules."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSession('Fall 2026');
                  setProgram('all');
                  setSemester('all');
                  setShift('all');
                  setStatus('all');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Program &amp; Section
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Session / Sem
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Shift
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Courses / Slots
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-4">
                      <Link
                        to="/chair/timetable/builder"
                        className="font-semibold text-primary hover:underline"
                      >
                        {row.programSection}
                      </Link>
                      <p className="mt-0.5 text-xs text-ink-muted tabular">{row.code}</p>
                    </td>
                    <td className="px-4 py-4 text-ink">{row.sessionSem}</td>
                    <td className="px-4 py-4 text-ink">{row.shift}</td>
                    <td className="px-4 py-4 text-ink tabular">{row.coursesSlots}</td>
                    <td className="px-4 py-4">
                      <Badge tone={row.statusTone}>{row.status}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {row.statusKey === 'Conflicts' && (
                          <>
                            <Link
                              to="/chair/timetable/builder"
                              className="inline-flex h-7 items-center rounded-btn border border-line bg-surface px-2.5 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
                            >
                              Open Builder
                            </Link>
                            <Link
                              to="/chair/timetable/resolution"
                              className="inline-flex h-7 items-center rounded-btn bg-danger-container px-2.5 text-xs font-semibold text-on-danger-container transition-colors duration-100 hover:opacity-90"
                            >
                              Resolve
                            </Link>
                          </>
                        )}

                        {row.statusKey === 'Published' && (
                          <Link
                            to="/chair/timetable/builder"
                            className="inline-flex h-7 items-center rounded-btn border border-line bg-surface px-2.5 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
                          >
                            View Grid
                          </Link>
                        )}

                        {row.statusKey === 'Draft' && (
                          <>
                            <Link
                              to="/chair/timetable/builder"
                              className="inline-flex h-7 items-center rounded-btn border border-line bg-surface px-2.5 text-xs font-medium text-ink transition-colors duration-100 hover:bg-surface-elevated"
                            >
                              Edit
                            </Link>
                            <Link
                              to="/chair/timetable/publish"
                              className="inline-flex h-7 items-center rounded-btn bg-primary px-2.5 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
                            >
                              Publish
                            </Link>
                          </>
                        )}
                      </div>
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

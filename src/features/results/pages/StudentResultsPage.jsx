import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import ResultsSubNav from '../components/ResultsSubNav';
import { MOCK_STUDENT_RESULTS } from '../data/results.mock';

const selectClass =
  'h-9 w-full appearance-none rounded-btn border border-line bg-surface-elevated pl-3 pr-8 text-[13px] font-medium text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';

export default function StudentResultsPage() {
  const data = MOCK_STUDENT_RESULTS;
  const [student, setStudent] = useState(data.students[0]);
  const [semester, setSemester] = useState(data.semesters[0]);
  const idPrefix = useId();

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Student Results</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Inspect semester-wise course marks, letter grades, GPA, CGPA, and publication status.
        </p>
      </div>

      <ResultsSubNav active="student" />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
        <Card className="grid gap-3 p-4 sm:grid-cols-2">
          {[
            { id: 'student', label: 'Student', value: student, set: setStudent, options: data.students },
            { id: 'semester', label: 'Academic Semester', value: semester, set: setSemester, options: data.semesters },
          ].map((field) => (
            <div key={field.id}>
              <label htmlFor={`${idPrefix}-${field.id}`} className="mb-1.5 block text-xs font-semibold text-ink">
                {field.label}
              </label>
              <div className="relative">
                <select
                  id={`${idPrefix}-${field.id}`}
                  value={field.value}
                  onChange={(e) => field.set(e.target.value)}
                  className={selectClass}
                >
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
              </div>
            </div>
          ))}
        </Card>
        <Card as="article" className="p-4">
          <p className="text-xs font-medium text-ink-muted">Semester GPA</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 text-primary tabular">{data.gpa}</p>
        </Card>
        <Card as="article" className="p-4">
          <p className="text-xs font-medium text-ink-muted">Cumulative CGPA</p>
          <p className="mt-1.5 text-[26px] font-semibold leading-8 text-ink tabular">{data.cgpa}</p>
        </Card>
        <Card as="article" className="border-warning/70 p-4">
          <p className="text-xs font-medium text-ink-muted">Publication</p>
          <div className="mt-4">
            <Badge tone="warning">{data.publication}</Badge>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden" aria-labelledby="course-grades-title">
        <div className="border-b border-line px-6 py-4">
          <h2 id="course-grades-title" className="text-base font-semibold text-ink">Course-wise Marks &amp; Grades</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">Course</th>
                <th scope="col" className="px-4 py-3 font-semibold">Credit Hours</th>
                <th scope="col" className="px-4 py-3 font-semibold">Obtained / Max</th>
                <th scope="col" className="px-4 py-3 font-semibold">Grade</th>
                <th scope="col" className="px-4 py-3 font-semibold">Grade Points</th>
                <th scope="col" className="px-6 py-3 font-semibold">Publication Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {data.courses.map((row) => (
                <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-3.5 font-semibold text-ink">{row.course}</td>
                  <td className="px-4 py-3.5 text-ink tabular">{row.credits}</td>
                  <td className="px-4 py-3.5 text-ink tabular">{row.marks}</td>
                  <td className="px-4 py-3.5 font-semibold text-success">{row.grade}</td>
                  <td className="px-4 py-3.5 text-ink tabular">{row.points}</td>
                  <td className="px-6 py-3.5">
                    <Badge tone={row.tone}>{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

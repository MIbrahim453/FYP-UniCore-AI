import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Badge from '../../../components/UI/Badge';
import { Card, CardHeader } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import ResultsSubNav from '../components/ResultsSubNav';
import { MOCK_RESULT_SUMMARY } from '../data/results.mock';

export default function ResultSummaryPage() {
  const data = MOCK_RESULT_SUMMARY;

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge tone="primary">{data.contextLabel}</Badge>
          <h1 className="mt-2 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Result Summary</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Statistical overview and grade distribution for BS-CS Semester 3A.
          </p>
        </div>
        <Link
          to="/chair/results/submission"
          className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
        >
          Proceed to Submission
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <ResultsSubNav active="summary" />

      <section aria-label="Result statistics" className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {data.kpis.map((kpi) => (
          <Card key={kpi.id} as="article" className={cn('p-4', kpi.borderClass)}>
            <p className="text-xs font-medium text-ink-muted">{kpi.label}</p>
            <p className={cn('mt-1.5 text-[26px] font-semibold leading-8 tabular', kpi.valueClass)}>{kpi.value}</p>
          </Card>
        ))}
      </section>

      <Card className="p-6" aria-labelledby="grade-dist-title">
        <CardHeader
          titleId="grade-dist-title"
          title="Grade Distribution"
          description="Pass rate: 88.1% (37 of 42 students)"
        />
        <ul className="mt-4 grid gap-x-4 gap-y-3.5 md:grid-cols-2">
          {data.grades.map((g) => (
            <li key={g.id}>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-ink">{g.label}</span>
                <span className={cn('font-semibold tabular', g.danger ? 'text-danger' : 'text-ink')}>
                  {g.count} students ({g.pct}%)
                </span>
              </div>
              <div
                className="mt-1.5 h-2 overflow-hidden rounded-full bg-chart-track"
                role="meter"
                aria-label={g.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={g.pct}
              >
                <div className={`h-full rounded-full ${g.bar}`} style={{ width: `${g.pct}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

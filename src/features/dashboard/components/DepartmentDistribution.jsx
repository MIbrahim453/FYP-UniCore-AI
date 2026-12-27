import { Card, CardHeader } from '../../../components/UI/Card';

const numberFormat = new Intl.NumberFormat('en-US');
const BAR_COLORS = ['bg-chart-2', 'bg-chart-1'];
const MAX_FILL = 92;

export default function DepartmentDistribution({ departments, termLabel }) {
  const maxHeadcount = Math.max(...departments.map((dept) => dept.headcount), 1);

  return (
    <Card className="p-6" aria-labelledby="department-distribution-title">
      <CardHeader
        titleId="department-distribution-title"
        title="Department Distribution"
        description={`Top ${departments.length} departments by ${termLabel} enrolled headcount`}
      />

      <ul className="mt-5 space-y-3">
        {departments.map((dept, index) => {
          const width = (dept.headcount / maxHeadcount) * MAX_FILL;
          return (
            <li key={dept.name}>
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <span className="truncate text-ink">{dept.name}</span>
                <span className="shrink-0 text-ink-muted tabular">{numberFormat.format(dept.headcount)}</span>
              </div>
              <div
                className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-chart-track"
                role="meter"
                aria-label={`${dept.name} enrolled headcount`}
                aria-valuemin={0}
                aria-valuemax={maxHeadcount}
                aria-valuenow={dept.headcount}
              >
                <div
                  className={`h-full rounded-full ${BAR_COLORS[index % BAR_COLORS.length]}`}
                  style={{ width: `${width}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

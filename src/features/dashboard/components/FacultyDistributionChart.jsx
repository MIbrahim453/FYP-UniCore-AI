import { Cell, Pie, PieChart, Tooltip } from 'recharts';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import ChartTooltip from './ChartTooltip';

const numberFormat = new Intl.NumberFormat('en-US');

const LEGEND_DOT = {
  series1: 'bg-chart-1',
  series2: 'bg-chart-2',
  series3: 'bg-chart-3',
};

export default function FacultyDistributionChart({ distribution }) {
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();
  const { segments, total } = distribution;

  return (
    <Card className="flex flex-col p-6" aria-labelledby="faculty-distribution-title">
      <CardHeader
        titleId="faculty-distribution-title"
        title="Faculty Distribution"
        description={distribution.subtitle}
      />

      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-6 sm:flex-row sm:justify-start xl:py-0">
        <div className="relative size-[120px] shrink-0">
          <PieChart width={120} height={120} accessibilityLayer>
            <Pie
              data={segments}
              dataKey="count"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={56}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={!reducedMotion}
            >
              {segments.map((segment) => (
                <Cell key={segment.id} fill={colors[segment.color]} />
              ))}
            </Pie>
            <Tooltip
              content={
                <ChartTooltip
                  formatValue={(value, entry) => `${numberFormat.format(value)} (${entry.payload.share}%)`}
                />
              }
            />
          </PieChart>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[15px] font-semibold leading-5 text-ink tabular">{numberFormat.format(total)}</span>
            <span className="text-[10px] text-ink-muted">Faculty</span>
          </div>
        </div>

        <ul className="w-full min-w-0 space-y-2.5 sm:flex-1">
          {segments.map((segment) => (
            <li key={segment.id} className="flex items-center justify-between gap-3 text-[13px]">
              <span className="flex min-w-0 items-center gap-2.5 text-ink">
                <span className={`size-2.5 shrink-0 rounded-full ${LEGEND_DOT[segment.color]}`} aria-hidden="true" />
                <span className="truncate">{segment.label}</span>
              </span>
              <span className="shrink-0 text-ink tabular">
                {segment.share}% ({numberFormat.format(segment.count)})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import ChartTooltip from './ChartTooltip';

export default function DepartmentPerformanceChart({ performance }) {
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <Card className="flex flex-col p-6" aria-labelledby="dept-performance-title">
      <CardHeader
        titleId="dept-performance-title"
        title="Department Performance Index"
        action={<span className="text-xs font-medium text-ink-muted">Pass Rate %</span>}
      />

      <div
        className="mt-5 h-[165px] w-full"
        role="img"
        aria-label={`Department pass rates: ${performance.map((item) => `${item.department} ${item.passRate}%`).join(', ')}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={performance} margin={{ top: 10, right: 12, bottom: 2, left: 12 }} barCategoryGap="24%">
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={{ stroke: colors.grid }}
              tick={{ fontSize: 11, fill: colors.axis }}
              dy={6}
            />
            <YAxis hide domain={[0, 105]} />
            <Tooltip
              cursor={{ fill: colors.grid, opacity: 0.25 }}
              content={
                <ChartTooltip
                  valueLabel="Pass Rate"
                  formatValue={(value) => `${value}%`}
                />
              }
            />
            <Bar dataKey="passRate" radius={[6, 6, 0, 0]} maxBarSize={46} isAnimationActive={!reducedMotion}>
              {performance.map((entry) => (
                <Cell key={entry.id} fill={colors[entry.colorKey] ?? colors.series2} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

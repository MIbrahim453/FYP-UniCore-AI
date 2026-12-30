import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import ChartTooltip from './ChartTooltip';

export default function AcademicActivityTrendChart({ trends }) {
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();
  const { points, rangeLabel } = trends;
  const lastIndex = points.length - 1;

  const renderDot = ({ cx, cy, index }) => (
    <circle
      key={`activity-dot-${index}`}
      cx={cx}
      cy={cy}
      r={3.5}
      fill={index === lastIndex ? colors.series1 : colors.series2}
    />
  );

  return (
    <Card className="flex flex-col p-6" aria-labelledby="academic-trends-title">
      <CardHeader
        titleId="academic-trends-title"
        title="Academic Activity Trends"
        action={<span className="text-xs font-medium text-ink-muted tabular">{rangeLabel}</span>}
      />

      <div
        className="mt-5 h-[136px] w-full"
        role="img"
        aria-label={`Academic activity index from ${rangeLabel}: ${points.map((p) => `${p.month} ${p.score}`).join(', ')}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 10, right: 16, bottom: 2, left: 16 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={colors.grid} />
            <XAxis
              dataKey="month"
              interval={0}
              tickLine={false}
              axisLine={{ stroke: colors.grid }}
              tick={{ fontSize: 10, fill: colors.axis }}
              dy={6}
            />
            <YAxis hide domain={[50, 100]} />
            <Tooltip
              cursor={{ stroke: colors.grid }}
              content={<ChartTooltip valueLabel="Completion Index" formatValue={(value) => `${value}%`} />}
            />
            <Line
              type="linear"
              dataKey="score"
              stroke={colors.series2}
              strokeWidth={2}
              dot={renderDot}
              activeDot={{ r: 5, fill: colors.series2, strokeWidth: 0 }}
              isAnimationActive={!reducedMotion}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

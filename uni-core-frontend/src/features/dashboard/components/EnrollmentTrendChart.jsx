import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Badge from '../../../components/UI/Badge';
import { Card, CardHeader } from '../../../components/UI/Card';
import useChartColors from '../../../hooks/useChartColors';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import ChartTooltip from './ChartTooltip';

const numberFormat = new Intl.NumberFormat('en-US');
const Y_TICKS = [19000, 21000, 23000, 25000];

export default function EnrollmentTrendChart({ enrollment }) {
  const colors = useChartColors();
  const reducedMotion = usePrefersReducedMotion();
  const { points } = enrollment;
  const lastIndex = points.length - 1;

  const renderTick = ({ x, y, payload, index }) => {
    const isLast = index === lastIndex;
    return (
      <text
        x={x}
        y={y + 14}
        textAnchor="middle"
        fontSize={10}
        fontWeight={isLast ? 600 : 400}
        fill={isLast ? colors.series2 : colors.axis}
      >
        {payload.value}
      </text>
    );
  };

  const renderDot = ({ cx, cy, index }) => (
    <circle
      key={`dot-${index}`}
      cx={cx}
      cy={cy}
      r={3.5}
      fill={index === lastIndex ? colors.series2 : colors.series1}
    />
  );

  return (
    <Card className="flex flex-col p-6" aria-labelledby="enrollment-trend-title">
      <CardHeader
        titleId="enrollment-trend-title"
        title="Student Enrollment Trends"
        description={enrollment.subtitle}
        action={<Badge tone="success">{enrollment.growthLabel}</Badge>}
      />
      <div className="mt-6 h-[180px] w-full" role="img" aria-label={`Student enrollment line chart: ${points.map((p) => `${p.term} ${numberFormat.format(p.headcount)}`).join(', ')}`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 8, right: 16, bottom: 4, left: -12 }}>
            <CartesianGrid vertical={false} strokeDasharray="4 4" stroke={colors.grid} />
            <XAxis
              dataKey="term"
              interval={0}
              tickLine={false}
              axisLine={{ stroke: colors.grid }}
              tick={renderTick}
              padding={{ left: 24, right: 16 }}
            />
            <YAxis
              domain={[19000, 25000]}
              ticks={Y_TICKS}
              tickFormatter={(value) => `${value / 1000}k`}
              tickLine={false}
              axisLine={false}
              width={44}
              tick={{ fontSize: 10, fill: colors.axis }}
            />
            <Tooltip
              cursor={{ stroke: colors.grid }}
              content={<ChartTooltip valueLabel="Headcount" formatValue={(value) => numberFormat.format(value)} />}
            />
            <Line
              type="linear"
              dataKey="headcount"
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

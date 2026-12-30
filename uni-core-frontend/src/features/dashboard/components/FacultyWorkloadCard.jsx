import { Card, CardHeader } from '../../../components/UI/Card';

export default function FacultyWorkloadCard({ workload, title = 'Faculty Workload Overview', rightLabel }) {
  return (
    <Card className="p-6" aria-labelledby="faculty-workload-title">
      <CardHeader
        titleId="faculty-workload-title"
        title={title}
        action={rightLabel ? <span className="text-xs font-medium text-ink-muted tabular">{rightLabel}</span> : null}
      />

      {/* Stacked segmented bar */}
      <div
        className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-chart-track"
        role="img"
        aria-label={`Faculty workload breakdown: ${workload.map((item) => `${item.label} ${item.share}%`).join(', ')}`}
      >
        {workload.map((segment) => (
          <div
            key={segment.id}
            className={segment.barClass}
            style={{ width: `${segment.share}%` }}
          />
        ))}
      </div>

      {/* Legend */}
      <ul className="mt-4 space-y-2.5 text-[13px]">
        {workload.map((segment) => (
          <li key={segment.id} className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2 text-ink">
              <span className={`size-2 shrink-0 rounded-full ${segment.barClass}`} aria-hidden="true" />
              <span className="truncate">{segment.label}</span>
            </span>
            <span className="shrink-0 font-semibold text-ink tabular">
              {segment.count} ({segment.share}%)
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

import { Card, CardHeader } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';

const TILE_STYLES = {
  default: { tile: 'border-line bg-surface', label: 'text-ink-muted', value: 'text-ink' },
  primary: { tile: 'border-line bg-surface', label: 'text-ink-muted', value: 'text-primary' },
  ai: { tile: 'border-ai/30 bg-ai-container', label: 'text-on-ai-container', value: 'text-ai' },
};

export default function AcademicActivityOverview({ readiness, termLabel }) {
  return (
    <Card className="p-6" aria-labelledby="academic-activity-title">
      <CardHeader
        titleId="academic-activity-title"
        title="Academic Activity Overview"
        description={`${termLabel} operational readiness milestones`}
      />

      <dl className="mt-5 grid grid-cols-2 gap-2">
        {readiness.map((item) => {
          const styles = TILE_STYLES[item.tone] ?? TILE_STYLES.default;
          return (
            <div key={item.id} className={cn('rounded-lg border px-3 py-3', styles.tile)}>
              <dt className={cn('text-xs font-medium', styles.label)}>{item.label}</dt>
              <dd className={cn('mt-1 text-xl font-semibold tabular', styles.value)}>{item.value}</dd>
            </div>
          );
        })}
      </dl>
    </Card>
  );
}

import { ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { Card, CardHeader } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';

const ACTIVITY_TYPES = {
  assignment: { icon: UserCheck, className: 'bg-primary-container text-primary' },
  security: { icon: ShieldCheck, className: 'bg-success-container text-success' },
  ai: { icon: Sparkles, className: 'bg-ai-container text-ai' },
};

export default function AdminActivityFeed({ activities }) {
  return (
    <Card className="p-6" aria-labelledby="admin-activity-title">
      <CardHeader titleId="admin-activity-title" title="Recent Administrative Activities" />

      {activities.length === 0 ? (
        <p className="mt-4 text-[13px] text-ink-muted">No administrative activity recorded for this term.</p>
      ) : (
        <ol className="mt-3 divide-y divide-line">
          {activities.map((activity) => {
            const type = ACTIVITY_TYPES[activity.type] ?? ACTIVITY_TYPES.assignment;
            const Icon = type.icon;
            return (
              <li key={activity.id} className="flex gap-3 py-3 last:pb-0">
                <span className={cn('mt-0.5 grid size-7 shrink-0 place-items-center rounded-full', type.className)}>
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] leading-5 text-ink">
                    {activity.before}
                    <strong className="font-semibold">{activity.highlight}</strong>
                    {activity.after}
                  </p>
                  <p className="text-xs font-medium text-ink-muted tabular">
                    By {activity.actor} · {activity.time}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
}

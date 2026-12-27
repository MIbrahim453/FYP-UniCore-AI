import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';

export default function PendingActionsCard({ pendingActions }) {
  const handleAction = (item) => {
    toast.info(`${item.action}: ${item.title}`, {
      description: 'Approval workflows are not connected to the backend yet. No changes were made.',
    });
  };

  return (
    <Card className="overflow-hidden" aria-labelledby="pending-actions-title">
      <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
        <h2 id="pending-actions-title" className="text-base font-semibold text-ink">
          Pending University-Level Actions
        </h2>
        <Badge tone="warning">{pendingActions.openCount} Open</Badge>
      </div>

      {pendingActions.items.length === 0 ? (
        <p className="px-6 py-8 text-center text-[13px] text-ink-muted">No university-level actions are pending.</p>
      ) : (
        <ul className="divide-y divide-line">
          {pendingActions.items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-4 px-6 py-3.5">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-[13px] text-ink-muted">{item.meta}</p>
              </div>
              <Button
                size="xs"
                variant={item.emphasis ? 'primary' : 'secondary'}
                onClick={() => handleAction(item)}
                aria-label={`${item.action}: ${item.title}`}
              >
                {item.action}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

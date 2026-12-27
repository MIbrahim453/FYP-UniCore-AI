import { Card, CardHeader } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';

const TONES = {
  ai: { item: 'border-ai/30 bg-ai-container', body: 'text-on-ai-container' },
  neutral: { item: 'border-line bg-surface-elevated', body: 'text-ink-muted' },
};

export default function NotificationsCard({ notifications, limit = 2 }) {
  const unreadCount = notifications.filter((item) => item.unread).length;
  const visible = notifications.slice(0, limit);

  return (
    <Card className="p-6" aria-labelledby="dashboard-notifications-title">
      <CardHeader
        titleId="dashboard-notifications-title"
        title="Notifications"
        action={
          <span className="text-xs font-semibold text-primary tabular">
            {unreadCount > 0 ? `${unreadCount} Unread` : 'All read'}
          </span>
        }
      />

      {visible.length === 0 ? (
        <p className="mt-4 text-[13px] text-ink-muted">You have no notifications.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {visible.map((item) => {
            const tone = TONES[item.tone] ?? TONES.neutral;
            return (
              <li key={item.id} className={cn('rounded-lg border px-3.5 py-3', tone.item)}>
                <p className="text-sm font-semibold text-ink">
                  {item.title}
                  {item.unread && <span className="sr-only"> (unread)</span>}
                </p>
                <p className={cn('mt-0.5 text-[13px] leading-5', tone.body)}>{item.body}</p>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

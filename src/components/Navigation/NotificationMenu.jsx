import { useId, useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import useDismiss from '../../hooks/useDismiss';
import { cn } from '../../utils/cn';

export default function NotificationMenu({ notifications, onMarkAllRead }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const panelId = useId();
  const unreadCount = notifications.filter((item) => item.unread).length;

  useDismiss(containerRef, open, () => setOpen(false));

  const label = unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        className="relative grid size-9 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 ease-out hover:text-ink"
      >
        <Bell className="size-4" aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-on-primary ring-2 ring-surface tabular">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full z-40 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-lg border border-line bg-surface shadow-pop"
        >
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <p className="text-sm font-semibold text-ink">Notifications</p>
            <button
              type="button"
              onClick={onMarkAllRead}
              disabled={unreadCount === 0}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline disabled:cursor-not-allowed disabled:text-ink-muted disabled:no-underline"
            >
              <CheckCheck className="size-3.5" aria-hidden="true" />
              Mark all as read
            </button>
          </div>

          {notifications.length === 0 ? (
            <p className="px-4 py-6 text-center text-[13px] text-ink-muted">You have no notifications.</p>
          ) : (
            <ul className="max-h-80 divide-y divide-line overflow-y-auto">
              {notifications.map((item) => (
                <li key={item.id} className={cn('flex gap-3 px-4 py-3', item.unread && 'bg-primary-container/30')}>
                  <span
                    className={cn(
                      'mt-1.5 size-2 shrink-0 rounded-full',
                      item.unread ? (item.tone === 'ai' ? 'bg-ai' : 'bg-primary') : 'bg-line',
                    )}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-ink">
                      {item.title}
                      {item.unread && <span className="sr-only"> (unread)</span>}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-ink-muted">{item.body}</p>
                    <p className="mt-1 text-[11px] text-ink-muted tabular">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

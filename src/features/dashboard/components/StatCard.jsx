import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';

const ICON_TONES = {
  primary: 'bg-primary-container text-primary',
  warning: 'bg-warning-container text-warning',
};

export default function StatCard({ label, value, badge, icon: Icon, iconTone = 'primary' }) {
  return (
    <Card as="article" className="flex items-center justify-between gap-4 p-4">
      <div className="min-w-0">
        <p className="text-[13px] font-medium text-ink-muted">{label}</p>
        <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink tabular">{value}</p>
        {badge && (
          <Badge tone={badge.tone} className="mt-1.5">
            {badge.label}
          </Badge>
        )}
      </div>
      <span className={cn('grid size-10 shrink-0 place-items-center rounded-btn', ICON_TONES[iconTone])}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
    </Card>
  );
}

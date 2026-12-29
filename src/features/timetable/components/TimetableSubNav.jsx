import { Link } from 'react-router-dom';
import { cn } from '../../../utils/cn';

const TIMETABLE_TABS = [
  { id: 'overview', label: 'Overview', to: '/chair/timetable' },
  { id: 'builder', label: 'Timetable Builder', to: '/chair/timetable/builder' },
  { id: 'availability', label: 'Availability', to: '/chair/timetable/availability' },
  { id: 'conflicts', label: 'Conflict Detection (2)', to: '/chair/timetable/conflicts' },
  { id: 'resolution', label: 'Conflict Resolution', to: '/chair/timetable/resolution' },
  { id: 'publish', label: 'Publish', to: '/chair/timetable/publish' },
];

export default function TimetableSubNav({ active }) {
  return (
    <nav aria-label="Timetable sections" className="flex flex-wrap items-center gap-2">
      {TIMETABLE_TABS.map((tab) => {
        const isActive = tab.id === active;
        return (
          <Link
            key={tab.id}
            to={tab.to}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'inline-flex h-8 items-center rounded-btn border px-3.5 text-xs font-semibold transition-colors duration-100',
              isActive
                ? 'border-navy bg-navy text-white dark:border-primary dark:bg-primary dark:text-on-primary'
                : 'border-line bg-surface text-ink-muted hover:bg-surface-elevated hover:text-ink',
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

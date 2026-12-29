import { Link } from 'react-router-dom';
import { cn } from '../../../utils/cn';

const EXAM_TABS = [
  { id: 'dashboard', label: 'Dashboard', to: '/chair/examinations' },
  { id: 'schedule', label: 'Schedule', to: '/chair/examinations/schedule' },
  { id: 'create', label: 'Create / Edit', to: '/chair/examinations/create' },
  { id: 'details', label: 'Exam Details', to: '/chair/examinations/details' },
  { id: 'reports', label: 'Reports', to: '/chair/examinations/reports' },
];

export default function ExaminationSubNav({ active }) {
  return (
    <nav aria-label="Examination sections" className="flex flex-wrap items-center gap-2">
      {EXAM_TABS.map((tab) => {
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

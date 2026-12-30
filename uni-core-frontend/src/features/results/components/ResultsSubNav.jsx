import { Link } from 'react-router-dom';
import { cn } from '../../../utils/cn';

const RESULTS_TABS = [
  { id: 'marks', label: '1. Marks Entry', to: '/chair/results' },
  { id: 'summary', label: '2. Result Summary', to: '/chair/results/summary' },
  { id: 'submission', label: '3. Result Submission', to: '/chair/results/submission' },
  { id: 'review', label: '4. Result Review', to: '/chair/results/review' },
  { id: 'student', label: '5. Student Results', to: '/chair/results/student' },
];

export default function ResultsSubNav({ active }) {
  return (
    <nav aria-label="Results workflow steps" className="flex flex-wrap items-center gap-2">
      {RESULTS_TABS.map((tab) => {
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

import { Link } from 'react-router-dom';
import { cn } from '../../../utils/cn';

const DMC_TABS = [
  { id: 'directory', label: 'DMC Directory', to: '/chair/dmc' },
  { id: 'preview', label: 'DMC Preview', to: '/chair/dmc/preview' },
  { id: 'workflow', label: 'Approval Workflow', to: '/chair/dmc/workflow' },
  { id: 'actions', label: 'Approval Actions', to: '/chair/dmc/actions' },
  { id: 'final', label: 'Final DMC', to: '/chair/dmc/final' },
];

export default function DmcSubNav({ active }) {
  return (
    <nav aria-label="DMC sections" className="flex flex-wrap items-center gap-2">
      {DMC_TABS.map((tab) => {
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

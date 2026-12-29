import { Link } from 'react-router-dom';
import { cn } from '../../../utils/cn';

const DOCUMENT_TABS = [
  { id: 'dashboard', label: 'Document Dashboard', to: '/chair/documents' },
  { id: 'directory', label: 'Document Directory', to: '/chair/documents/directory' },
  { id: 'details', label: 'Document Details', to: '/chair/documents/details' },
  { id: 'inbox', label: 'Approval Inbox', to: '/chair/documents/inbox' },
  { id: 'timeline', label: 'Approval Timeline', to: '/chair/documents/timeline' },
];

export default function DocumentsSubNav({ active }) {
  return (
    <nav aria-label="Document management sections" className="flex flex-wrap items-center gap-2">
      {DOCUMENT_TABS.map((tab) => {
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

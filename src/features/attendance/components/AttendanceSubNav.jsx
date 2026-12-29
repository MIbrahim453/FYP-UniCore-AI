import { Link } from 'react-router-dom';
import { cn } from '../../../utils/cn';

const ATTENDANCE_TABS = [
  { id: 'overview', label: 'Overview', to: '/chair/attendance' },
  { id: 'course', label: 'Course Attendance', to: '/chair/attendance/course' },
  { id: 'submission', label: 'Submission', to: '/chair/attendance/submission' },
  { id: 'reports', label: 'Reports', to: '/chair/attendance/reports' },
];

export default function AttendanceSubNav({ active }) {
  return (
    <nav aria-label="Attendance sections" className="flex flex-wrap items-center gap-2">
      {ATTENDANCE_TABS.map((tab) => {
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

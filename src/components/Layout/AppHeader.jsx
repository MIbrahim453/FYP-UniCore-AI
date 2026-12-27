import { PanelLeft } from 'lucide-react';
import ThemeToggle from '../Common/ThemeToggle';
import Breadcrumbs from '../Navigation/Breadcrumbs';
import GlobalSearch from '../Navigation/GlobalSearch';
import NotificationMenu from '../Navigation/NotificationMenu';
import TermSelector from '../Navigation/TermSelector';
import UserMenu from '../Navigation/UserMenu';

/** Fixed 68px application top bar. */
export default function AppHeader({
  breadcrumbs,
  navItems,
  user,
  terms,
  termId,
  onTermChange,
  notifications,
  onMarkAllRead,
  onToggleSidebar,
  toggleLabel,
}) {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center gap-3 border-b border-line bg-surface px-4 sm:px-6">
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label={toggleLabel}
        title={toggleLabel}
        className="grid size-9 shrink-0 place-items-center rounded-btn border border-line bg-surface text-ink-muted transition-colors duration-100 ease-out hover:text-ink"
      >
        <PanelLeft className="size-4" aria-hidden="true" />
      </button>

      <Breadcrumbs items={breadcrumbs} className="ml-1 hidden min-w-0 md:block" />

      <div className="ml-auto flex items-center gap-3">
        <GlobalSearch
          items={navItems}
          placeholder={user.searchPlaceholder}
          className="hidden w-[236px] lg:block"
        />
        <TermSelector terms={terms} value={termId} onChange={onTermChange} className="hidden w-[160px] sm:block" />
        <NotificationMenu notifications={notifications} onMarkAllRead={onMarkAllRead} />
        <ThemeToggle />
        <span className="hidden h-9 w-px bg-line sm:block" aria-hidden="true" />
        <UserMenu user={user} settingsPath={user.settingsPath ?? '/admin/settings'} />
      </div>
    </header>
  );
}

import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, LogOut, Settings } from 'lucide-react';
import useDismiss from '../../hooks/useDismiss';

export default function UserMenu({ user, settingsPath }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const menuId = useId();
  const close = () => setOpen(false);

  useDismiss(containerRef, open, close);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Account menu for ${user.name}`}
        className="flex items-center gap-2.5 rounded-btn p-0.5 text-left transition-colors duration-100 hover:bg-surface-elevated xl:pr-2"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white dark:bg-primary dark:text-on-primary">
          {user.initials}
        </span>
        <span className="hidden max-w-[116px] leading-tight xl:block">
          <span className="block truncate text-[13px] font-semibold text-ink">{user.name}</span>
          <span className="block truncate text-xs text-ink-muted">{user.headerRoleLabel ?? user.roleLabel}</span>
        </span>
        <ChevronDown className="hidden size-3.5 text-ink-muted sm:block xl:hidden" aria-hidden="true" />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          className="absolute right-0 top-full z-40 mt-2 w-60 overflow-hidden rounded-lg border border-line bg-surface shadow-pop"
        >
          <div className="border-b border-line px-4 py-3">
            <p className="text-sm font-semibold text-ink">{user.name}</p>
            <p className="text-xs text-ink-muted">{user.headerRoleLabel ?? user.roleLabel}</p>
          </div>
          <div className="py-1">
            <Link
              to={settingsPath}
              role="menuitem"
              onClick={close}
              className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-ink transition-colors duration-100 hover:bg-surface-elevated"
            >
              <Settings className="size-4 text-ink-muted" aria-hidden="true" />
              Account settings
            </Link>
            <Link
              to="/login"
              role="menuitem"
              onClick={close}
              className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-danger transition-colors duration-100 hover:bg-surface-elevated"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

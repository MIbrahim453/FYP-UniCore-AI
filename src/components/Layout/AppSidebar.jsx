import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import LogoMark from '../Common/LogoMark';
import { cn } from '../../utils/cn';

function SidebarNavItem({ item, collapsed, onNavigate }) {
  const Icon = item.icon;
  return (
    <li>
      <NavLink
        to={item.path}
        onClick={onNavigate}
        title={collapsed ? item.label : undefined}
        aria-label={collapsed ? item.label : undefined}
        className={({ isActive }) =>
          cn(
            'flex h-10 items-center gap-3 rounded-btn px-3 text-sm font-medium transition-colors duration-100 ease-out',
            collapsed && 'justify-center px-0',
            isActive
              ? item.accent === 'ai'
                ? 'bg-ai text-white shadow-hairline'
                : 'bg-brand text-white shadow-hairline'
              : 'text-slate-300 hover:bg-white/5 hover:text-white',
          )
        }
      >
        <Icon className="size-[18px] shrink-0" aria-hidden="true" />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </NavLink>
    </li>
  );
}

/**
 * Navy application sidebar used by the desktop rail (expanded / collapsed)
 * and the mobile navigation drawer.
 */
export default function AppSidebar({ items, user, institution, collapsed = false, onNavigate, onClose }) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-white">
      {/* Brand */}
      <div
        className={cn(
          'flex h-[68px] shrink-0 items-center gap-3 border-b border-sidebar-line px-4',
          collapsed && 'justify-center px-0',
        )}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-btn border border-white/15 bg-white/5 text-brand-light">
          <LogoMark />
        </span>
        {!collapsed && (
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-base font-bold tracking-tight text-white">UniCore</p>
            <p className="text-xs font-medium text-brand-light">{user.roleLabel}</p>
          </div>
        )}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close navigation menu"
            className="grid size-9 place-items-center rounded-btn text-slate-300 transition-colors duration-100 hover:bg-white/5 hover:text-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="uc-sidebar-scroll flex-1 overflow-y-auto px-3 py-3">
        <ul className="space-y-1">
          {items.map((item) => (
            <SidebarNavItem key={item.id} item={item} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </ul>
      </nav>

      {/* Institution status */}
      <div className="shrink-0 border-t border-sidebar-line p-3">
        <div
          className={cn('flex items-center gap-3 rounded-btn bg-white/5 px-3 py-2.5', collapsed && 'justify-center px-0')}
          title={collapsed ? `${institution.name} · ${institution.syncLabel}` : undefined}
        >
          <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
          {collapsed ? (
            <span className="sr-only">
              {institution.name}, {institution.syncLabel}
            </span>
          ) : (
            <div className="min-w-0 leading-tight">
              <p className="truncate text-xs font-semibold text-white">{institution.name}</p>
              <p className="mt-0.5 truncate text-xs text-slate-400">{institution.syncLabel}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

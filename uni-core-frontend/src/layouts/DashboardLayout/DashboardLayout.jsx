import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AppHeader from '../../components/Layout/AppHeader';
import AppSidebar from '../../components/Layout/AppSidebar';
import { buildBreadcrumbs, findNavigationItem, getNavigationForRole } from '../../constants/appNavigation';
import {
  MOCK_ACADEMIC_TERMS,
  MOCK_NOTIFICATIONS,
  MOCK_ROLE_SESSIONS,
} from '../../constants/mockSession';
import { cn } from '../../utils/cn';

const SIDEBAR_STORAGE_KEY = 'unicore-sidebar-collapsed';
const DESKTOP_QUERY = '(min-width: 1024px)';

function getInitialCollapsed() {
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/** Authenticated application shell: collapsible sidebar, header, and content area. */
export default function DashboardLayout({ role = 'super-admin' }) {
  const session = MOCK_ROLE_SESSIONS[role] ?? MOCK_ROLE_SESSIONS['super-admin'];
  const { user, institution } = session;
  const [collapsed, setCollapsed] = useState(getInitialCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [termId, setTermId] = useState(MOCK_ACADEMIC_TERMS[0].id);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const { pathname } = useLocation();

  const navItems = getNavigationForRole(user.role);
  const currentItem = findNavigationItem(navItems, pathname);
  const term = MOCK_ACADEMIC_TERMS.find((item) => item.id === termId) ?? MOCK_ACADEMIC_TERMS[0];

  const breadcrumbs = buildBreadcrumbs(pathname, currentItem, user);

  const closeMobile = () => setMobileOpen(false);

  const handleToggleSidebar = () => {
    if (!window.matchMedia(DESKTOP_QUERY).matches) {
      setMobileOpen(true);
      return;
    }
    const next = !collapsed;
    setCollapsed(next);
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
    } catch {
      // Persistence is optional.
    }
  };

  const markAllRead = () => setNotifications((items) => items.map((item) => ({ ...item, unread: false })));

  // Lock page scroll and support Escape while the mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const handleBreakpoint = (event) => {
      if (event.matches) setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleBreakpoint);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [mobileOpen]);

  const sidebarProps = { items: navItems, user, institution };

  return (
    <div className="min-h-screen bg-canvas text-ink lg:flex">
      <a
        href="#app-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-btn focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink focus:shadow-pop"
      >
        Skip to content
      </a>

      {/* Desktop sidebar rail */}
      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 overflow-hidden transition-[width] duration-200 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none lg:block',
          collapsed ? 'w-[76px]' : 'w-[260px]',
        )}
      >
        <AppSidebar {...sidebarProps} collapsed={collapsed} />
      </aside>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={closeMobile}
              className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] max-w-[85vw] shadow-pop lg:hidden"
            >
              <AppSidebar {...sidebarProps} onNavigate={closeMobile} onClose={closeMobile} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          breadcrumbs={breadcrumbs}
          navItems={navItems}
          user={user}
          terms={MOCK_ACADEMIC_TERMS}
          termId={termId}
          onTermChange={setTermId}
          notifications={notifications}
          onMarkAllRead={markAllRead}
          onToggleSidebar={handleToggleSidebar}
          toggleLabel={collapsed ? 'Expand sidebar' : 'Toggle sidebar'}
        />
        <main id="app-content" className="flex-1 px-4 py-6 sm:px-6">
          <Outlet context={{ term, notifications, navItems, currentItem, user }} />
        </main>
      </div>
    </div>
  );
}

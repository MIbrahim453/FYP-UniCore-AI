import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogIn, Menu, X } from 'lucide-react';
import Logo from '../Common/Logo';
import ThemeToggle from '../Common/ThemeToggle';
import useActiveSection from '../../hooks/useActiveSection';
import { LANDING_SECTIONS } from '../../constants/landingContent';

const SECTION_IDS = LANDING_SECTIONS.map((section) => section.id);

export default function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleBreakpoint);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#home" aria-label="UniCore home" onClick={closeMenu}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LANDING_SECTIONS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-btn px-3.5 py-2 text-sm font-medium transition-colors duration-100 ease-out ${
                    isActive ? 'bg-primary-container text-on-primary-container' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            to="/login"
            className="hidden items-center gap-2 rounded-btn bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-opacity duration-100 ease-out hover:opacity-90 sm:inline-flex"
          >
            <LogIn className="size-4" aria-hidden="true" />
            Sign in
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid size-9 place-items-center rounded-btn border border-line bg-surface text-ink lg:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-surface lg:hidden"
          >
            <ul className="space-y-1 px-4 py-3">
              {LANDING_SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={closeMenu}
                    className={`block rounded-btn px-3 py-2.5 text-sm font-medium ${
                      activeId === section.id ? 'bg-primary-container text-on-primary-container' : 'text-ink'
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-btn bg-primary px-3 py-2.5 text-sm font-semibold text-on-primary"
                >
                  <LogIn className="size-4" aria-hidden="true" />
                  Sign in
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import Logo from '../Common/Logo';
import { CORE_MODULES, LANDING_SECTIONS } from '../../constants/landingContent';

export default function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="col-span-2 max-w-sm md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-6 text-ink-muted">
            An AI-powered, multi-department university management system that brings academic and administrative operations
            into one coherent platform.
          </p>
        </div>

        <nav aria-label="Footer sections">
          <h3 className="text-sm font-semibold text-ink">Platform</h3>
          <ul className="mt-4 space-y-2.5">
            {LANDING_SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-sm text-ink-muted transition-colors duration-100 hover:text-ink">
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold text-ink">Core modules</h3>
          <ul className="mt-4 space-y-2.5">
            {CORE_MODULES.map((module) => (
              <li key={module.title}>
                <a href="#features" className="text-sm text-ink-muted transition-colors duration-100 hover:text-ink">
                  {module.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="tabular">© {year} UniCore. All rights reserved.</p>
          <p>One platform for faculties, departments, and the people who run them.</p>
        </div>
      </div>
    </footer>
  );
}

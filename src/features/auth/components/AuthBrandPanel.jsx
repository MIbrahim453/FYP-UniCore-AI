/**
 * Navy brand panel shown beside authentication forms on large screens.
 * Content is supplied by each auth page so the layout stays consistent.
 */
export default function AuthBrandPanel({ badge, eyebrow, title, description, children }) {
  return (
    <aside className="hidden flex-col justify-between bg-navy px-10 py-8 text-white lg:flex">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-btn border border-white/15 bg-white/5 text-brand-light">
            <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
              <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M6 9.5v5L12 18l6-3.5v-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M21 7.5V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-base font-bold tracking-tight text-white">UniCore</span>
        </div>

        {badge && (
          <span className="rounded-sm border border-brand-light/25 bg-brand/20 px-3 py-1 text-xs font-medium text-brand-light">
            {badge}
          </span>
        )}
      </div>

      {/* Center Content */}
      <div className="mx-auto w-full max-w-md">
        <p className="text-xs font-semibold text-brand-light">{eyebrow}</p>
        <h2 className="mt-2.5 text-[28px] font-bold leading-[36px] tracking-[-0.3px] text-white">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>

      {/* Bottom Footer */}
      <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
        <p className="tabular">© 2026 UniCore Systems, Inc.</p>
        <p>SOC 2 Type II &amp; FERPA</p>
      </div>
    </aside>
  );
}

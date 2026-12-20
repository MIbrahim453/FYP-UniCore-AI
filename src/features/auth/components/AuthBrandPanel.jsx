import { ShieldCheck, Sparkles } from 'lucide-react';

const PULSE_METRICS = [
  { label: 'Active Term', value: 'Fall 2026', highlight: false },
  { label: 'Course Fill', value: '96.4%', highlight: false },
  { label: 'AI Load Fit', value: '94.8%', highlight: true },
];

export default function AuthBrandPanel() {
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

        <span className="rounded-sm border border-brand-light/25 bg-brand/20 px-3 py-1 text-xs font-medium text-brand-light">
          Enterprise SSO Ready
        </span>
      </div>

      {/* Center Content */}
      <div className="mx-auto w-full max-w-md">
        <p className="text-xs font-semibold text-brand-light">Unified University Workspace</p>
        <h2 className="mt-2.5 text-[28px] font-bold leading-[36px] tracking-[-0.3px] text-white">
          One platform connecting leadership, faculty, students, and alumni.
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Sign in with your institutional credentials. Your assigned university role automatically configures your
          workspace, permissions, and academic tools.
        </p>

        {/* Institutional Pulse Card */}
        <div className="mt-8 rounded-xl border border-white/10 bg-navy-2/90 p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="grid size-7 place-items-center rounded-btn bg-brand/25 text-brand-light">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold text-white">Fall 2026 Institutional Pulse</p>
            </div>
            <span className="text-xs font-semibold text-brand-light">Live Sync</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {PULSE_METRICS.map((metric) => (
              <div key={metric.label} className="rounded-lg border border-white/10 bg-navy/85 p-3">
                <p className="text-[11px] font-medium text-slate-400">{metric.label}</p>
                <p
                  className={`mt-1 text-sm font-bold tabular ${
                    metric.highlight ? 'text-brand-light' : 'text-white'
                  }`}
                >
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="size-4 shrink-0 text-brand-light" aria-hidden="true" />
            Role-based access &amp; encrypted audit trail
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
        <p className="tabular">© 2026 UniCore Systems, Inc.</p>
        <p>SOC 2 Type II &amp; FERPA</p>
      </div>
    </aside>
  );
}

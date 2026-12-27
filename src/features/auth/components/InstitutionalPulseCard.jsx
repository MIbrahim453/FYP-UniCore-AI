import { ShieldCheck, Sparkles } from 'lucide-react';

const PULSE_METRICS = [
  { label: 'Active Term', value: 'Fall 2026', highlight: false },
  { label: 'Course Fill', value: '96.4%', highlight: false },
  { label: 'AI Load Fit', value: '94.8%', highlight: true },
];

export default function InstitutionalPulseCard() {
  return (
    <div className="rounded-xl border border-white/10 bg-navy-2/90 p-5">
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
            <p className={`mt-1 text-sm font-bold tabular ${metric.highlight ? 'text-brand-light' : 'text-white'}`}>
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
  );
}

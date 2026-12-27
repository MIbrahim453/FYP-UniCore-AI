import { ShieldCheck } from 'lucide-react';

export default function SecurityProtocolCard({ title, steps }) {
  return (
    <div className="rounded-xl border border-white/10 bg-navy-2/90 p-5">
      <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
        <span className="grid size-7 place-items-center rounded-btn bg-brand/25 text-brand-light">
          <ShieldCheck className="size-4" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold text-white">{title}</p>
      </div>

      <ol className="mt-4 list-inside list-decimal space-y-2.5 text-xs leading-5 text-slate-200 marker:text-slate-200">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

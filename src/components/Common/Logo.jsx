import LogoMark from './LogoMark';

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid size-9 place-items-center rounded-btn bg-navy text-white dark:bg-primary dark:text-on-primary">
        <LogoMark />
      </span>
      <span className="text-lg font-bold tracking-tight text-ink">UniCore</span>
    </span>
  );
}

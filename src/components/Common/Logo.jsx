export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid size-9 place-items-center rounded-btn bg-navy text-white dark:bg-primary dark:text-on-primary">
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
          <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 9.5v5L12 18l6-3.5v-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M21 7.5V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-ink">UniCore</span>
    </span>
  );
}

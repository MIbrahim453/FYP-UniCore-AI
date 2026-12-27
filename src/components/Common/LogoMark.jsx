/** UniCore graduation-cap mark (inherits color from `currentColor`). */
export default function LogoMark({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 9.5v5L12 18l6-3.5v-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M21 7.5V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

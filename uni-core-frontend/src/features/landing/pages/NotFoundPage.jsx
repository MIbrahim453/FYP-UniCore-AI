import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="rounded-xl border border-line bg-surface p-8 shadow-pop">
        <p className="text-sm font-semibold text-primary">Page not found</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-[-0.25px] text-ink">We couldn’t find that page</h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          The address may be incorrect or the page may have moved. Return to the home page to continue.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-btn bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-opacity duration-100 ease-out hover:opacity-90"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </section>
  );
}

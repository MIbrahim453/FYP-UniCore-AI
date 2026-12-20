import { Suspense, useEffect, useRef, useState } from 'react';

/**
 * Defers mounting a below-the-fold section until the user scrolls near it
 * (or navigates directly to its #hash anchor). Preserves the section id so
 * anchor navigation works before the chunk is loaded.
 */
export default function LazyOnScroll({ id, minHeight = 'min-h-[420px]', children }) {
  const hostRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.location.hash === `#${id}`;
  });

  useEffect(() => {
    if (shouldLoad) return undefined;

    const handleHashChange = () => {
      if (window.location.hash === `#${id}`) {
        setShouldLoad(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return () => window.removeEventListener('hashchange', handleHashChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px 0px' },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [id, shouldLoad]);

  return (
    <div id={id} ref={hostRef} className={`scroll-mt-[68px] ${shouldLoad ? '' : minHeight}`}>
      {shouldLoad ? (
        <Suspense
          fallback={
            <div className={`mx-auto flex max-w-7xl items-center justify-center px-4 py-24 ${minHeight}`}>
              <div className="h-32 w-full max-w-3xl animate-pulse rounded-xl border border-line bg-surface/60" />
            </div>
          }
        >
          {children}
        </Suspense>
      ) : null}
    </div>
  );
}

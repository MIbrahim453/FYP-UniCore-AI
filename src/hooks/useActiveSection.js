import { useEffect, useState } from 'react';

/**
 * Tracks which page section is currently in view based on scroll position
 * below the fixed 68px header, and keeps an existing URL hash in sync so
 * the browser bar never shows a stale section anchor while scrolling.
 */
export default function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0]);
  const idsKey = sectionIds.join('|');

  useEffect(() => {
    const ids = idsKey.split('|');
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const offset = 150;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      setActiveId((prev) => {
        if (prev !== current && window.location.hash && window.location.hash !== `#${current}`) {
          window.history.replaceState(null, '', `#${current}`);
        }
        return current;
      });
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [idsKey]);

  return activeId;
}

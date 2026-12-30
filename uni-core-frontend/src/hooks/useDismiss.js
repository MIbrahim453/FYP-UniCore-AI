import { useEffect } from 'react';

/**
 * Calls `onDismiss` when the user clicks outside `ref` or presses Escape
 * while `open` is true. Used by dropdowns, menus, and popovers.
 */
export default function useDismiss(ref, open, onDismiss) {
  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) onDismiss();
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onDismiss();
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [ref, open, onDismiss]);
}

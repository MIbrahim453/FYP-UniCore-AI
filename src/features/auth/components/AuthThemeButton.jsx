import { Moon, Sun } from 'lucide-react';
import useTheme from '../../../hooks/useTheme';

export default function AuthThemeButton() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex items-center gap-2 rounded-btn border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors duration-100 ease-out hover:text-ink"
    >
      {isDark ? <Sun className="size-3.5" aria-hidden="true" /> : <Moon className="size-3.5" aria-hidden="true" />}
      {isDark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}

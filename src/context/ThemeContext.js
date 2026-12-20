import { createContext } from 'react';

export const THEME_STORAGE_KEY = 'unicore-theme';

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

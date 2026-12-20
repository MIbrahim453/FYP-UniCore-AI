import { MotionConfig } from 'framer-motion';
import ThemeProvider from '../../context/ThemeProvider';

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}

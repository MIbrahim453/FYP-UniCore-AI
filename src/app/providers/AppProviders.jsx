import { MotionConfig } from 'framer-motion';
import ThemeProvider from '../../context/ThemeProvider';
import ThemedToaster from '../../components/Feedback/ThemedToaster';

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        {children}
        <ThemedToaster />
      </MotionConfig>
    </ThemeProvider>
  );
}

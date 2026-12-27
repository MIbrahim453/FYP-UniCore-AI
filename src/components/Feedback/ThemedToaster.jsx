import { Toaster } from 'sonner';
import useTheme from '../../hooks/useTheme';

/** App-wide toast host that follows the active UniCore theme. */
export default function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster theme={theme} position="top-right" closeButton toastOptions={{ className: 'font-sans' }} />;
}

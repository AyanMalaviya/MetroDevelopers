// src/components/Notifications/LeaseAlertNotifier.jsx
import { Toaster } from 'sonner';
import { useTheme } from '../../context/ThemeContext';

/**
 * Global Sonner toaster host for subtle transient feedback (e.g. PWA updates
 * and explicit browser-notification clicks). No bottom modal pops up on load.
 */
export default function LeaseAlertNotifier() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Toaster
      theme={isDark ? 'dark' : 'light'}
      position="bottom-left"
      containerAriaLabel="Status messages"
      offset={{ bottom: 20, left: 20 }}
      mobileOffset={{ bottom: 16, left: 12, right: 72 }}
      visibleToasts={2}
      gap={10}
      toastOptions={{
        classNames: {
          toast: 'rounded-none',
        },
      }}
    />
  );
}

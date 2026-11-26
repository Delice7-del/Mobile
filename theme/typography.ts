import { Platform } from 'react-native';

export const font = {
  family: Platform.select({
    web: "'Lexend', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    default: 'Lexend',
  }),
};

/**
 * Automatically injects the Lexend font stylesheet on Web platforms.
 */
export const injectLexendWebFont = () => {
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    const existing = document.getElementById('lexend-font-link');
    if (!existing) {
      const link = document.createElement('link');
      link.id = 'lexend-font-link';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }
};

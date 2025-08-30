/**
 * Dark theme utilities for CXXX Mini-App
 */

// Theme configuration
export const theme = {
  colors: {
    bg: '#05060a',
    surface: '#0a0b0f',
    border: 'rgba(255, 255, 255, 0.1)',
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
      muted: 'rgba(255, 255, 255, 0.5)',
    },
    glass: 'rgba(255, 255, 255, 0.05)',
    glassHover: 'rgba(255, 255, 255, 0.1)',
  },
  gradients: {
    main: 'radial-gradient(1200px_800px_at_20%_-10%,rgba(76,0,255,0.35),transparent),radial-gradient(1000px_600px_at_80%_0%,rgba(0,250,255,0.25),transparent),#05060a',
  }
};

// Theme utilities
export const themeUtils = {
  // Apply dark theme to document
  applyDarkTheme: () => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = theme.colors.bg;
    document.body.style.color = theme.colors.text.primary;
  },

  // Remove dark theme
  removeDarkTheme: () => {
    document.documentElement.classList.remove('dark');
    document.body.style.backgroundColor = '';
    document.body.style.color = '';
  },

  // Check if dark theme is active
  isDarkTheme: () => {
    return document.documentElement.classList.contains('dark');
  },

  // Toggle theme
  toggleTheme: () => {
    if (themeUtils.isDarkTheme()) {
      themeUtils.removeDarkTheme();
    } else {
      themeUtils.applyDarkTheme();
    }
  }
};

// Initialize dark theme on load
if (typeof window !== 'undefined') {
  themeUtils.applyDarkTheme();
}

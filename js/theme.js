/**
 * Theme Switcher: js/theme.js
 * Manages light/dark mode, persists choice in localStorage,
 * and respects system prefers-color-scheme on first load.
 */

(function () {
  const THEME_STORAGE_KEY = 'ashraful-portfolio-theme';
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeColorMeta = document.getElementById('theme-color-meta');

  /**
   * Determine the initial theme
   * Priority: 1. Saved localStorage, 2. OS preference, 3. Light fallback
   */
  function getPreferredTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme) {
      return savedTheme;
    }
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  /**
   * Apply theme to the document and update UI indicators
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    if (themeIcon) {
      if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        if (themeToggleBtn) {
          themeToggleBtn.setAttribute('aria-label', 'Switch to light theme');
          themeToggleBtn.setAttribute('title', 'Switch to light theme');
        }
      } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        if (themeToggleBtn) {
          themeToggleBtn.setAttribute('aria-label', 'Switch to dark theme');
          themeToggleBtn.setAttribute('title', 'Switch to dark theme');
        }
      }
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#0b1020' : '#1f3864');
    }
  }

  // Initialize theme immediately
  const initialTheme = getPreferredTheme();
  applyTheme(initialTheme);

  // Toggle theme on button click
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      applyTheme(newTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, newTheme);
      } catch (e) {
        console.warn('LocalStorage unavailable for theme persistence.', e);
      }
    });
  }

  // Listen to system theme change if no manual choice was stored
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
})();

const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');

function updateThemeButton(theme: 'light' | 'dark') {
  if (!themeButton) return;

  const isDark = theme === 'dark';
  themeButton.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.dataset.currentTheme = theme;
}

if (themeButton) {
  const initialTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  updateThemeButton(initialTheme);

  themeButton.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // The control still works for this page view when storage is unavailable.
    }

    document.documentElement.dataset.themePreference = nextTheme;
    updateThemeButton(nextTheme);
  });
}

themeMedia.addEventListener('change', (event) => {
  const preference = document.documentElement.dataset.themePreference;
  if (preference === 'light' || preference === 'dark') return;

  const theme = event.matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  updateThemeButton(theme);
});

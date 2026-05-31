function SunriseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 18h16" />
      <path d="M7 15a5 5 0 0 1 10 0" />
      <path d="M12 3v4" />
      <path d="m4.9 7.9 2.8 2.8" />
      <path d="m19.1 7.9-2.8 2.8" />
      <path d="M2 22h20" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.5 14.8A8 8 0 0 1 9.2 3.5 8.5 8.5 0 1 0 20.5 14.8Z" />
    </svg>
  );
}

function ThemeToggle({ theme, onThemeChange }) {
  return (
    <div className="theme-toggle" aria-label="Choose color theme">
      <button
        type="button"
        className={theme === 'light' ? 'active' : ''}
        onClick={() => onThemeChange('light')}
      >
        {theme === 'light' && <SunriseIcon />}
        Light
      </button>
      <button
        type="button"
        className={theme === 'dark' ? 'active' : ''}
        onClick={() => onThemeChange('dark')}
      >
        {theme === 'dark' && <MoonIcon />}
        Dark
      </button>
    </div>
  );
}

export default ThemeToggle;

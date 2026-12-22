const { useState, useEffect } = React;

function ThemeToggle() {
  const getInitialTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isDark = theme === 'dark';

  return (
    <button
      className="btn btn-primary rounded-circle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={isDark ? 'Светлая тема' : 'Тёмная тема'}
    >
      <img
        src={isDark ? 'images/night.png' : 'images/day.png'}
        className="button-img"
        alt={isDark ? 'Светлая тема' : 'Тёмная тема'}
      />
    </button>
  );
}

function mountThemeToggle() {
  const place = document.getElementById('btn-night-shift-place');
  if (!place) {
    requestAnimationFrame(mountThemeToggle);
    return;
  }
  ReactDOM.createRoot(place).render(<ThemeToggle />);
}

mountThemeToggle();
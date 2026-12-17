// 라이트·다크 전환. 깜빡임을 막으려고 <head>에서 실행한다.
(() => {
  const KEY = 'daily-calc:theme';
  const osDark = window.matchMedia('(prefers-color-scheme: dark)');

  function saved() {
    try {
      const value = localStorage.getItem(KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    const label = document.getElementById('theme-label');
    if (label) label.textContent = theme === 'dark' ? '라이트 모드' : '다크 모드';
  }

  apply(saved() || (osDark.matches ? 'dark' : 'light'));

  // 직접 고르기 전까지는 OS 설정 변화를 따라간다
  osDark.addEventListener('change', (e) => {
    if (!saved()) apply(e.matches ? 'dark' : 'light');
  });

  document.addEventListener('DOMContentLoaded', () => {
    apply(document.documentElement.dataset.theme);
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(theme);
      try {
        localStorage.setItem(KEY, theme);
      } catch {}
    });
  });
})();

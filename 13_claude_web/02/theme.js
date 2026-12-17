// 라이트/다크 테마. 화면이 그려지기 전에 적용하려고 <head>에서 불러온다
const THEME_KEY = 'calc-theme';
const osDark = window.matchMedia('(prefers-color-scheme: dark)');

function savedTheme() {
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return theme === 'light' || theme === 'dark' ? theme : null;
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.getElementById('theme-toggle');
  if (button) button.textContent = theme === 'dark' ? '☀️ 라이트' : '🌙 다크';
}

applyTheme(savedTheme() || (osDark.matches ? 'dark' : 'light'));

// 직접 고르기 전까지는 OS 설정 변화를 따라간다
osDark.addEventListener('change', (e) => {
  if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light');
});

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(document.documentElement.dataset.theme);
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  });
});

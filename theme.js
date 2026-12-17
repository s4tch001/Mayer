const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

document.documentElement.dataset.theme = savedTheme || (prefersDark ? 'dark' : 'light');

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme-button');

  function updateButton() {
    button.textContent = document.documentElement.dataset.theme === 'dark'
      ? 'Light mode'
      : 'Dark mode';
  }

  button.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    updateButton();
  });

  updateButton();
});

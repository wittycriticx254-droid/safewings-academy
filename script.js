// Safewings Academy — script.js
// Theme toggle + simple mobile nav

const root = document.documentElement;
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

function setTheme(light) {
  if (light) root.classList.add('light');
  else root.classList.remove('light');
  localStorage.setItem('sfa-theme', light ? 'light' : 'dark');
}

const saved = localStorage.getItem('sfa-theme');
if (saved) setTheme(saved === 'light'); else setTheme(prefersLight);

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-toggle-theme]')) {
    const isLight = root.classList.contains('light');
    setTheme(!isLight);
  }
  if (e.target.closest('[data-toggle-mobile]')) {
    document.querySelector('#mobileMenu')?.classList.toggle('open');
  }
});

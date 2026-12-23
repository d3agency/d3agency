import { connectContactForm } from './contact-form.js';

const questionForm = document.querySelector('#contact-form');
if (questionForm) connectContactForm(questionForm);

// Theme: follows the system until the visitor picks one; the choice is stored.
// The head script applies a stored choice before first paint, so nothing flashes.
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('[data-theme-toggle]');
const themeColors = { light: '#ffffff', dark: '#0b0c0e' };

function currentTheme() {
  const set = root.getAttribute('data-theme');
  return set === 'light' || set === 'dark' ? set : media.matches ? 'dark' : 'light';
}

function showTheme() {
  const theme = currentTheme();
  root.setAttribute('data-theme-now', theme);
  themeButton?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  if (root.hasAttribute('data-theme')) {
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = themeColors[theme];
  }
}

themeButton?.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch { /* Private mode: the choice lasts for this page. */ }
  showTheme();
});
media.addEventListener('change', showTheme);
showTheme();

// Mobile menu.
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('#site-nav');

function setMenu(open, { focusButton = false } = {}) {
  header.dataset.open = String(open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.dataset.menu = open ? 'open' : '';
  // The open menu covers the page, so keyboard focus stays in the header.
  for (const el of document.querySelectorAll('body > :not(.site-header, script)')) el.inert = open;
  if (open) nav.querySelector('a')?.focus();
  else if (focusButton) menuButton.focus();
}

if (header && menuButton && nav) {
  menuButton.addEventListener('click', () => setMenu(header.dataset.open !== 'true'));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.dataset.open === 'true') setMenu(false, { focusButton: true });
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });
  const onScroll = () => { header.dataset.scrolled = String(window.scrollY > 0); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Board: announce the chosen route. The switching itself is CSS.
const boardStatus = document.querySelector('[data-board-status]');
for (const input of document.querySelectorAll('input[name="board-project"]')) {
  input.addEventListener('change', () => { if (boardStatus) boardStatus.textContent = `${input.dataset.label}.`; });
}

// ===== 1. MOBILE NAV (HAMBURGER) =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

hamburger.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

// Close the menu when the screen grows to desktop size
window.addEventListener('resize', () => {
  if (window.innerWidth >= 820) setMenu(false);
});

// ===== 2. SMOOTH SCROLLING (with fixed-header offset) =====
const headerHeight = () => document.querySelector('.site-header').offsetHeight;

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = id === '#home' ? 0 : target.getBoundingClientRect().top + window.scrollY - headerHeight();
    window.scrollTo({ top, behavior: 'smooth' });
    setMenu(false);
  });
});

// Highlight the nav link of the section currently in view
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navAnchors.forEach((a) =>
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id)
      );
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((s) => observer.observe(s));

// ===== 3a. THEME TOGGLE (DARK / LIGHT) =====
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = themeBtn.querySelector('.theme-icon');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (e) {}
applyTheme(savedTheme || 'light');

themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// ===== 3b. PROJECT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');
const noResults = document.getElementById('no-results');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

    let visible = 0;
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible++;
    });
    noResults.hidden = visible > 0;
  });
});

// ===== 4. CERTIFICATE MODAL =====
const modal = document.getElementById('cert-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
let lastFocused = null;

function openModal(item) {
  const img = item.querySelector('img');
  lastFocused = item;
  modalImg.src = img.currentSrc || img.src;
  modalImg.alt = img.alt;
  modalTitle.textContent = item.dataset.title;
  modalDesc.textContent = item.dataset.desc;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll('.cert-item').forEach((item) => {
  item.addEventListener('click', () => openModal(item));
});

modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// ===== 5. IMAGE PLACEHOLDER (shows if your PNG file is not added yet) =====
const placeholderSvg = (label) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">' +
    '<rect width="100%" height="100%" fill="#e2e8f0"/>' +
    '<rect x="30" y="30" width="740" height="540" fill="none" stroke="#94a3b8" stroke-width="4" stroke-dasharray="14 10"/>' +
    '<text x="50%" y="50%" font-family="Arial" font-size="36" fill="#64748b" text-anchor="middle">' +
    label + '</text></svg>'
  );

document.querySelectorAll('.cert-item img').forEach((img) => {
  img.addEventListener('error', () => {
    img.onerror = null;
    img.src = placeholderSvg(img.alt + ' (scan PNG here)');
  }, { once: true });
});

// ===== 6. FOOTER YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();
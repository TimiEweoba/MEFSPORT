import './style.css';

import { renderTopBar } from './components/topbar.js';
import { renderNavbar, initNavbar } from './components/navbar.js';
import { renderHero } from './components/hero.js';
import { renderStories, initStories } from './components/stories.js';
import { renderMatchCentre, initMatchCentre } from './components/matchcentre.js';
import { renderStore } from './components/store.js';
import { renderAdvertising, initAdvertising } from './components/advertising.js';
import { renderCommunity, renderFooter } from './components/community.js';

// ── Mount application ──────────────────────────────────────────────────────
function mount() {
  const app = document.getElementById('app');
  if (!app) {
    console.error('MEFSPORTS: #app element not found');
    return;
  }

  app.innerHTML = `
    ${renderTopBar()}
    ${renderNavbar()}
    <main id="main-content" role="main" aria-label="MEFSPORTS main content">
      ${renderHero()}
      ${renderStories()}
      ${renderMatchCentre()}
      ${renderStore()}
      ${renderAdvertising()}
      ${renderCommunity()}
    </main>
    ${renderFooter()}
  `;

  // ── Initialise interactive components ──
  initNavbar();
  initStories();
  initMatchCentre();
  initAdvertising();

  // ── Scroll-reveal observer ──
  initReveal();

  // ── Smooth scroll for anchor links ──
  initSmoothScroll();
}

// ── Scroll-reveal ──────────────────────────────────────────────────────────
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

// ── Smooth scroll for in-page anchors ─────────────────────────────────────
function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (href === '#' || href === '#!') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const offset = 100; // account for sticky nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
}

// ── Boot ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', mount);

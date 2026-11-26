import { config } from '../config.js';

export function renderNavbar() {
  const links = config.nav
    .map(
      (item) =>
        `<a href="${item.href}" class="navbar__link" aria-label="Go to ${item.label}">${item.label}</a>`
    )
    .join('');

  return `
    <nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
      <div class="container">
        <div class="navbar__inner">

          <!-- Logo / Wordmark -->
          <a href="#home" class="navbar__logo" aria-label="MEFSPORTS Home">
            <div class="navbar__logo-mark" aria-hidden="true">
              ${logoSvg()}
            </div>
            <span class="navbar__wordmark">MEF<span>SPORTS</span></span>
          </a>

          <!-- Desktop links -->
          <div class="navbar__links" role="list">
            ${links}
          </div>

          <!-- Desktop CTA -->
          <div class="navbar__cta">
            <a
              href="${config.whatsapp.channelUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary btn--sm"
              id="nav-join-cta"
              aria-label="Join the MEFSPORTS WhatsApp community"
            >
              Join the Community
            </a>
          </div>

          <!-- Hamburger -->
          <button
            class="navbar__hamburger"
            id="hamburger-btn"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <div class="navbar__mobile" id="mobile-menu" aria-hidden="true" role="dialog" aria-label="Mobile navigation">
        ${config.nav
          .map(
            (item) =>
              `<a href="${item.href}" class="navbar__mobile-link" aria-label="${item.label}">${item.label}</a>`
          )
          .join('')}
        <a
          href="${config.whatsapp.channelUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--primary navbar__mobile-cta"
          aria-label="Join the community"
        >
          Join the Community
        </a>
      </div>
    </nav>
  `;
}

export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  // ── Hamburger toggle ──
  hamburger?.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });

  // ── Close mobile menu on link click ──
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      hamburger?.classList.remove('is-open');
      hamburger?.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // ── Scroll shadow ──
  const handleScroll = () => {
    if (window.scrollY > 10) {
      navbar?.classList.add('navbar--scrolled');
    } else {
      navbar?.classList.remove('navbar--scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function logoSvg() {
  return `
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8" stroke="#C2EF74" stroke-width="2"/>
      <path d="M6 10 L10 6 L14 10 L10 14 Z" fill="#C2EF74"/>
    </svg>
  `;
}

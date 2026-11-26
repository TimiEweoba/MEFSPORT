import { config } from '../config.js';

export function renderHero() {
  return `
    <section class="hero" id="home" aria-label="Hero – MEFSPORTS homepage">

      <!-- Background image -->
      <div class="hero__bg" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1540747913346-19212a4f3f2b?w=1600&q=85&fit=crop&auto=format"
          alt="Football fans in a packed stadium"
          loading="eager"
          fetchpriority="high"
          onerror="this.src='https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1600&q=80&fit=crop'"
        />
      </div>

      <!-- Main content -->
      <div class="hero__content">
        <div class="container">
          <div class="hero__inner">

            <!-- Editorial headline -->
            <div class="hero__editorial">
              <div class="hero__label" aria-label="MEFSPORTS – Football Culture">
                <span class="hero__label-line" aria-hidden="true"></span>
                MEFSPORTS · Football Culture
              </div>

              <h1 class="hero__headline">
                Football is<br>
                <em>more than</em>
                a game.
              </h1>

              <p class="hero__copy">
                Stories, opinions, matchday moments and the culture that brings us together.
                Welcome to the home of MEFSPORTS.
              </p>

              <div class="hero__actions">
                <a
                  href="#stories"
                  class="btn btn--primary btn--lg"
                  id="hero-explore-cta"
                  aria-label="Explore MEFSPORTS stories"
                >
                  Explore the Stories
                </a>
                <a
                  href="#mef-store"
                  class="btn btn--outline-light btn--lg"
                  id="hero-store-cta"
                  aria-label="Discover MEF Store merchandise"
                >
                  Discover MEF Store
                </a>
              </div>

              <!-- Audience stat -->
              <div class="hero__stats" aria-label="MEFSPORTS audience">
                <div class="hero__stat">
                  <div class="hero__stat-value">77K+</div>
                  <div class="hero__stat-label">WhatsApp Followers</div>
                </div>
                <div class="hero__stat">
                  <div class="hero__stat-value">🇳🇬</div>
                  <div class="hero__stat-label">Nigerian Football First</div>
                </div>
                <div class="hero__stat">
                  <div class="hero__stat-value">24/7</div>
                  <div class="hero__stat-label">Football Coverage</div>
                </div>
              </div>
            </div>

            <!-- Feature panels -->
            <div class="hero__panels" role="list" aria-label="Quick access panels">

              <!-- Match Centre panel -->
              <a
                href="#match-centre"
                class="hero__panel"
                role="listitem"
                aria-label="Go to Match Centre"
                id="hero-panel-matchcentre"
              >
                <div class="hero__panel-bg" aria-hidden="true">
                  <img
                    src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80&fit=crop&auto=format"
                    alt="Football match in action"
                    loading="lazy"
                    onerror="this.style.display='none'"
                  />
                </div>
                <div class="hero__panel-content">
                  <div class="hero__panel-label">Live Now</div>
                  <div class="hero__panel-title">The Match Centre</div>
                  <div class="hero__panel-sub">Every match. Every moment.</div>
                  <div class="hero__panel-arrow">
                    View fixtures
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
              </a>

              <!-- MEF Store panel -->
              <a
                href="#mef-store"
                class="hero__panel"
                role="listitem"
                aria-label="Go to MEF Store"
                id="hero-panel-store"
              >
                <div class="hero__panel-bg" aria-hidden="true">
                  <img
                    src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&fit=crop&auto=format"
                    alt="Football merchandise"
                    loading="lazy"
                    onerror="this.style.display='none'"
                  />
                </div>
                <div class="hero__panel-content">
                  <div class="hero__panel-label">MEF Store</div>
                  <div class="hero__panel-title">Wear Your Passion</div>
                  <div class="hero__panel-sub">Discover football merchandise.</div>
                  <div class="hero__panel-arrow">
                    Shop now
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

import { config } from '../config.js';

export function renderAdvertising() {
  return `
    <section class="section advertising" id="advertising" aria-labelledby="advertising-heading">
      <div class="container">

        <!-- Header -->
        <div class="advertising__header">
          <div class="section-label section-label--light">Partnerships & Advertising</div>
          <h2 class="section-title" id="advertising-heading">
            Put your brand in the<br>heart of the conversation.
          </h2>
          <p class="advertising__copy">
            Connect your business with a passionate, football-focused audience through sponsored stories,
            brand features, advertising placements and collaborative campaigns.
          </p>
        </div>

        <!-- Audience stats -->
        <div class="advertising__stat-block" aria-label="MEFSPORTS audience size">
          <div class="ad-stat reveal">
            <div class="ad-stat__value">77K+</div>
            <div class="ad-stat__label">WhatsApp Channel Followers</div>
            <div class="ad-stat__source">As displayed on MEFSPORTS WhatsApp profile</div>
          </div>
          <div class="ad-stat reveal reveal--delay-1">
            <div class="ad-stat__value">🇳🇬</div>
            <div class="ad-stat__label">Nigerian Football Community</div>
            <div class="ad-stat__source">Engaged, football-passionate audience</div>
          </div>
          <div class="ad-stat reveal reveal--delay-2">
            <div class="ad-stat__value">24/7</div>
            <div class="ad-stat__label">Active Community</div>
            <div class="ad-stat__source">Consistent daily engagement</div>
          </div>
        </div>

        <!-- Opportunity cards -->
        <div class="advertising__opportunities">

          <div class="opp-card reveal">
            <div class="opp-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M3 5h16M3 10h10M3 15h13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="opp-card__title">Sponsored Articles</div>
            <p class="opp-card__desc">
              Tell your brand story through compelling editorial content, published to our engaged football audience.
            </p>
          </div>

          <div class="opp-card reveal reveal--delay-1">
            <div class="opp-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="3" y="4" width="16" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/>
                <path d="M8 19h6M11 15v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="opp-card__title">Display Advertising</div>
            <p class="opp-card__desc">
              Premium banner placements across the MEFSPORTS digital platform for maximum brand visibility.
            </p>
          </div>

          <div class="opp-card reveal reveal--delay-2">
            <div class="opp-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 3l2.5 5.5L19 9.5l-4 4 1 5.5L11 16.5 6 19l1-5.5-4-4 5.5-1z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="opp-card__title">Brand Collaborations</div>
            <p class="opp-card__desc">
              Full creative campaigns co-developed with the MEFSPORTS team for authentic, community-first storytelling.
            </p>
          </div>

          <div class="opp-card reveal">
            <div class="opp-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M19 4L2 11l6 2.5M19 4l-7 15-3.5-6.5M19 4L8 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="opp-card__title">WhatsApp Promotions</div>
            <p class="opp-card__desc">
              Direct reach into our 77K+ WhatsApp community with carefully curated brand messages.
            </p>
          </div>

          <div class="opp-card reveal reveal--delay-1">
            <div class="opp-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 2C6 2 2 6 2 11s4 9 9 9 9-4 9-9-4-9-9-9z" stroke="currentColor" stroke-width="1.6"/>
                <path d="M11 7v4l3 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="opp-card__title">Product Features</div>
            <p class="opp-card__desc">
              Showcase your product to football fans through curated editorial features and community spotlights.
            </p>
          </div>

          <div class="opp-card reveal reveal--delay-2">
            <div class="opp-card__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M4 22v-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="opp-card__title">Campaign Partnerships</div>
            <p class="opp-card__desc">
              Season-long or campaign-based partnerships aligned with football calendars and major tournaments.
            </p>
          </div>

        </div>

        <!-- CTA block with form -->
        <div class="advertising__cta-block">
          <h3 class="advertising__cta-title">Ready to get started?</h3>
          <p class="advertising__cta-sub">Tell us about your brand and we'll be in touch.</p>

          <form class="partnership-form" id="partnership-form" aria-label="Partnership enquiry form" novalidate>

            <div class="form-field">
              <label class="form-label" for="partner-name">Your Name *</label>
              <input class="form-input" type="text" id="partner-name" name="name" placeholder="Full name" required aria-required="true"/>
              <span class="form-error" id="error-name" role="alert">Please enter your name.</span>
            </div>

            <div class="form-field">
              <label class="form-label" for="partner-brand">Brand / Company *</label>
              <input class="form-input" type="text" id="partner-brand" name="brand" placeholder="Brand name" required aria-required="true"/>
              <span class="form-error" id="error-brand" role="alert">Please enter your brand or company name.</span>
            </div>

            <div class="form-field">
              <label class="form-label" for="partner-email">Email Address *</label>
              <input class="form-input" type="email" id="partner-email" name="email" placeholder="hello@yourbrand.com" required aria-required="true"/>
              <span class="form-error" id="error-email" role="alert">Please enter a valid email address.</span>
            </div>

            <div class="form-field">
              <label class="form-label" for="partner-type">Partnership Type</label>
              <select class="form-input" id="partner-type" name="type" aria-label="Partnership type">
                <option value="">Select an option</option>
                <option value="sponsored-article">Sponsored Article</option>
                <option value="display-ad">Display Advertising</option>
                <option value="brand-collab">Brand Collaboration</option>
                <option value="whatsapp">WhatsApp Promotion</option>
                <option value="campaign">Campaign Partnership</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div class="form-field form-field--full">
              <label class="form-label" for="partner-message">Message</label>
              <textarea class="form-input form-textarea" id="partner-message" name="message" placeholder="Tell us about your brand and what you're looking for…" aria-label="Your message"></textarea>
            </div>

            <div class="form-submit">
              <button type="submit" class="btn btn--primary btn--lg" id="partnership-submit" aria-label="Submit partnership enquiry">
                Discuss a Partnership
              </button>
              <a
                href="${config.whatsapp.partnershipUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--outline-light"
                aria-label="Contact via WhatsApp"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div class="form-success" id="form-success" role="status" aria-live="polite">
              ✓ Thank you! We'll be in touch soon to discuss your partnership.
            </div>

          </form>
        </div>

      </div>
    </section>
  `;
}

export function initAdvertising() {
  const form = document.getElementById('partnership-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // ── Validate name ──
    const name = form.querySelector('#partner-name');
    const nameErr = document.getElementById('error-name');
    if (!name?.value.trim()) {
      nameErr?.classList.add('is-visible');
      name?.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      nameErr?.classList.remove('is-visible');
      name?.setAttribute('aria-invalid', 'false');
    }

    // ── Validate brand ──
    const brand = form.querySelector('#partner-brand');
    const brandErr = document.getElementById('error-brand');
    if (!brand?.value.trim()) {
      brandErr?.classList.add('is-visible');
      brand?.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      brandErr?.classList.remove('is-visible');
      brand?.setAttribute('aria-invalid', 'false');
    }

    // ── Validate email ──
    const email = form.querySelector('#partner-email');
    const emailErr = document.getElementById('error-email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email?.value.trim() || !emailRegex.test(email.value)) {
      emailErr?.classList.add('is-visible');
      email?.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      emailErr?.classList.remove('is-visible');
      email?.setAttribute('aria-invalid', 'false');
    }

    if (valid) {
      // Build WhatsApp message from form data
      const type = form.querySelector('#partner-type')?.value || 'General';
      const message = form.querySelector('#partner-message')?.value || '';
      const waText = encodeURIComponent(
        `Partnership Enquiry\n\nName: ${name.value}\nBrand: ${brand.value}\nEmail: ${email.value}\nType: ${type}\n\n${message}`
      );
      const waUrl = `https://wa.me/REPLACE_WITH_ACTUAL_PHONE_NUMBER?text=${waText}`;

      // Show success state
      document.getElementById('form-success')?.classList.add('is-visible');
      form.querySelector('#partnership-submit').textContent = 'Sent!';
      form.querySelector('#partnership-submit').disabled = true;

      // Open WhatsApp in new tab
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      // Reset after delay
      setTimeout(() => {
        form.reset();
        document.getElementById('form-success')?.classList.remove('is-visible');
        const btn = form.querySelector('#partnership-submit');
        if (btn) {
          btn.textContent = 'Discuss a Partnership';
          btn.disabled = false;
        }
      }, 5000);
    }
  });
}

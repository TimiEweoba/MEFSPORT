import { config } from '../config.js';

export function renderCommunity() {
  return `
    <section class="section community" id="community" aria-labelledby="community-heading">
      <div class="container">
        <div class="community__inner">

          <!-- Left: Call to action -->
          <div>
            <div class="section-label" style="color:rgba(255,255,255,0.6);">Community</div>
            <h2 class="community__heading" id="community-heading">
              Football is better<br>when we're in it together.
            </h2>
            <p class="community__copy">
              MEFSPORTS started as a WhatsApp community and that community remains the heart
              of everything we do. Join tens of thousands of Nigerian football fans for
              matchday conversations, opinions and moments that matter.
            </p>
            <div class="community__cta-row">
              <a
                href="${config.whatsapp.channelUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--dark btn--lg"
                id="community-whatsapp-cta"
                aria-label="Join MEFSPORTS on WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M15.5 2.5A7.5 7.5 0 102.4 12.75L1.5 16.5l3.85-.88A7.5 7.5 0 0015.5 2.5z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M6.5 7.5c0 3 4 5.5 5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
                </svg>
                Follow on WhatsApp
              </a>
            </div>
          </div>

          <!-- Right: Social links -->
          <div class="community__socials">
            <div class="community__socials-title">Also find us on</div>
            <div class="social-links" role="list">

              <a
                href="${config.socials.instagram}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
                role="listitem"
                aria-label="Follow MEFSPORTS on Instagram"
              >
                <div class="social-link__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" stroke-width="1.8"/>
                    <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                  </svg>
                </div>
                <div class="social-link__info">
                  <div class="social-link__platform">Instagram</div>
                  <div class="social-link__handle">@mefsports – Update handle in config</div>
                </div>
                <svg class="social-link__arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>

              <a
                href="${config.socials.twitter}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
                role="listitem"
                aria-label="Follow MEFSPORTS on X / Twitter"
              >
                <div class="social-link__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M4 4l16 16M4 20L20 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                  </svg>
                </div>
                <div class="social-link__info">
                  <div class="social-link__platform">Twitter / X</div>
                  <div class="social-link__handle">@mefsports – Update handle in config</div>
                </div>
                <svg class="social-link__arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>

              <a
                href="${config.socials.tiktok}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
                role="listitem"
                aria-label="Follow MEFSPORTS on TikTok"
              >
                <div class="social-link__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <div class="social-link__info">
                  <div class="social-link__platform">TikTok</div>
                  <div class="social-link__handle">@mefsports – Update handle in config</div>
                </div>
                <svg class="social-link__arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>

              <a
                href="${config.socials.youtube}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
                role="listitem"
                aria-label="Follow MEFSPORTS on YouTube"
              >
                <div class="social-link__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="6" width="20" height="13" rx="4" stroke="currentColor" stroke-width="1.8"/>
                    <path d="M10 9.5l5 2.5-5 2.5V9.5z" fill="currentColor"/>
                  </svg>
                </div>
                <div class="social-link__info">
                  <div class="social-link__platform">YouTube</div>
                  <div class="social-link__handle">MEFSPORTS – Update handle in config</div>
                </div>
                <svg class="social-link__arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  `;
}

export function renderFooter() {
  const year = new Date().getFullYear();

  return `
    <footer class="footer" id="footer" role="contentinfo" aria-label="MEFSPORTS site footer">
      <div class="container">
        <div class="footer__main">

          <!-- Brand column -->
          <div>
            <div class="footer__brand-logo">
              <div class="footer__logo-mark" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="9" stroke="#C2EF74" stroke-width="2"/>
                  <path d="M7 11 L11 7 L15 11 L11 15 Z" fill="#C2EF74"/>
                </svg>
              </div>
              <span class="footer__wordmark">MEFSPORTS</span>
            </div>
            <p class="footer__desc">
              Nigeria's premier football media community. Stories, matchday moments
              and the football culture that brings us together.
            </p>
            <div class="footer__social-row" aria-label="Social media links">
              <a href="${config.socials.instagram}" target="_blank" rel="noopener noreferrer" class="footer__social-btn" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" stroke-width="1.8"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
              </a>
              <a href="${config.socials.twitter}" target="_blank" rel="noopener noreferrer" class="footer__social-btn" aria-label="Twitter / X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 4l16 16M4 20L20 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </a>
              <a href="${config.socials.tiktok}" target="_blank" rel="noopener noreferrer" class="footer__social-btn" aria-label="TikTok">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
              <a href="${config.socials.youtube}" target="_blank" rel="noopener noreferrer" class="footer__social-btn" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="6" width="20" height="13" rx="4" stroke="currentColor" stroke-width="1.8"/>
                  <path d="M10 9.5l5 2.5-5 2.5V9.5z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Football coverage -->
          <div>
            <div class="footer__col-title">Football</div>
            <div class="footer__links">
              <a href="#stories" class="footer__link">Football News</a>
              <a href="#stories" class="footer__link">Analysis</a>
              <a href="#stories" class="footer__link">Transfers</a>
              <a href="#match-centre" class="footer__link">Match Centre</a>
              <a href="#stories" class="footer__link">Football Culture</a>
              <a href="#community" class="footer__link">Community</a>
            </div>
          </div>

          <!-- MEF Store -->
          <div>
            <div class="footer__col-title">MEF Store</div>
            <div class="footer__links">
              <a href="#mef-store" class="footer__link">All Products</a>
              <a href="#mef-store" class="footer__link">Apparel</a>
              <a href="#mef-store" class="footer__link">Accessories</a>
              <a href="${config.whatsapp.storeEnquiryUrl}" target="_blank" rel="noopener noreferrer" class="footer__link">Order via WhatsApp</a>
            </div>
          </div>

          <!-- Partnerships & Contact -->
          <div>
            <div class="footer__col-title">Partnerships</div>
            <div class="footer__links">
              <a href="#advertising" class="footer__link">Advertise With Us</a>
              <a href="#advertising" class="footer__link">Sponsored Content</a>
              <a href="#advertising" class="footer__link">Brand Partnerships</a>
              <a href="mailto:${config.contact.partnershipEmail}" class="footer__link">${config.contact.partnershipEmail}</a>
            </div>
            <div class="footer__col-title" style="margin-top:1.5rem;">Contact</div>
            <div class="footer__links">
              <a href="mailto:${config.contact.email}" class="footer__link">${config.contact.email}</a>
              <a href="${config.whatsapp.businessUrl}" target="_blank" rel="noopener noreferrer" class="footer__link">WhatsApp Business</a>
            </div>
          </div>

        </div>

        <!-- Bottom bar -->
        <div class="footer__bottom">
          <span>© ${year} MEFSPORTS. All rights reserved.</span>
          <div class="footer__bottom-links">
            <a href="#" class="footer__bottom-link">Privacy Policy</a>
            <a href="#" class="footer__bottom-link">Terms of Use</a>
            <a href="#advertising" class="footer__bottom-link">Advertise</a>
          </div>
        </div>

      </div>
    </footer>
  `;
}

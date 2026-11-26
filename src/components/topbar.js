import { config } from '../config.js';

export function renderTopBar() {
  return `
    <div class="topbar" role="banner" aria-label="Site information bar">
      <div class="container">
        <div class="topbar__inner">
          <div class="topbar__brand">
            <span class="topbar__dot" aria-hidden="true"></span>
            <span>MEFSPORTS</span>
            <span aria-hidden="true">|</span>
            <span>Football. Culture. Community.</span>
          </div>
          <div class="topbar__ticker" aria-label="Latest updates">
            Nigeria's premier football media community — Follow us on WhatsApp
          </div>
          <nav class="topbar__links" aria-label="Quick links">
            <a href="${config.whatsapp.channelUrl}" target="_blank" rel="noopener noreferrer" aria-label="Follow on WhatsApp">WhatsApp</a>
            <a href="${config.socials.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>
            <a href="${config.socials.twitter}" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">Twitter</a>
          </nav>
        </div>
      </div>
    </div>
  `;
}

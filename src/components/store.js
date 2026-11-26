import { products } from '../data/products.js';
import { config } from '../config.js';

export function renderStore() {
  return `
    <section class="section store" id="mef-store" aria-labelledby="store-heading">
      <div class="container">

        <!-- Header -->
        <div class="store__header">
          <div>
            <div class="store__badge" aria-label="MEF Store">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 4h8l-1 6H3L2 4zM4 4V3a2 2 0 014 0v1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
              MEF Store
            </div>
            <div class="section-label">Football Merchandise</div>
            <h2 class="section-title" id="store-heading">Represent the game.</h2>
            <p class="section-subtitle" style="margin-top:0.75rem;">
              Discover football merchandise for people who live the game.
            </p>
          </div>
          <a
            href="${config.whatsapp.storeEnquiryUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--dark"
            aria-label="Browse MEF Store on WhatsApp"
          >
            Browse Full Store
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 8h8M9 5l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>

        <!-- Product grid -->
        <div class="store__grid" role="list" aria-label="MEF Store products">
          ${products.map(renderProductCard).join('')}
        </div>

        <!-- WhatsApp note -->
        <div style="margin-top:2.5rem;padding:1.5rem;background:var(--color-surface);border-left:4px solid var(--color-green);max-width:640px;">
          <p style="font-size:var(--text-sm);color:var(--text-muted);line-height:var(--leading-relaxed);">
            <strong style="color:var(--color-dark-text);">How to order:</strong>
            Click "Enquire on WhatsApp" on any product to send a message directly to MEF Store.
            Our team will respond with pricing, sizing and availability.
          </p>
        </div>

      </div>
    </section>
  `;
}

function renderProductCard(product) {
  const enquiryUrl = `${config.whatsapp.storeEnquiryUrl}?text=${encodeURIComponent(product.enquiryText)}`;

  return `
    <article class="product-card reveal" role="listitem" aria-label="${product.name}">
      <div class="product-card__image">
        <img
          src="${product.image}"
          alt="${product.imageAlt}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&fit=crop'"
        />
        ${product.badge ? `<span class="product-card__badge" aria-label="${product.badge}">${product.badge}</span>` : ''}
      </div>
      <div class="product-card__body">
        <div class="product-card__cat">${product.category}</div>
        <div class="product-card__name">${product.name}</div>
        <p class="product-card__desc">${product.description}</p>
        <div class="product-card__avail">${product.availability}</div>
      </div>
      <div class="product-card__footer">
        <a
          href="${enquiryUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="product-card__cta"
          aria-label="Enquire about ${product.name} on WhatsApp"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M13 2.5A6.5 6.5 0 102.98 11.04L2 14l3.03-.97A6.5 6.5 0 0013 2.5z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  `;
}

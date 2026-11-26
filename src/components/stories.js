import { articles, categories } from '../data/articles.js';

let activeCategory = 'All Stories';
let searchQuery = '';

export function renderStories() {
  return `
    <section class="section" id="stories" aria-labelledby="stories-heading">
      <div class="container">

        <!-- Section header -->
        <div class="stories__header">
          <div class="stories__header-left">
            <div class="section-label">Latest Stories</div>
            <h2 class="section-title" id="stories-heading">Stories worth<br>talking about.</h2>
            <p class="section-subtitle" style="margin-top:0.75rem;">
              Football news, opinions and culture from MEFSPORTS.
            </p>
          </div>
        </div>

        <!-- Category filters -->
        <div class="stories__filters" role="group" aria-label="Filter stories by category" id="category-filters">
          ${categories
            .map(
              (cat) =>
                `<button
                  class="filter-btn${cat === activeCategory ? ' is-active' : ''}"
                  data-category="${cat}"
                  aria-pressed="${cat === activeCategory}"
                  aria-label="Filter by ${cat}"
                >
                  ${cat}
                </button>`
            )
            .join('')}
        </div>

        <!-- Search -->
        <div class="stories__search" role="search" aria-label="Search articles">
          <svg class="stories__search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" stroke-width="1.5"/>
            <path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <input
            type="search"
            id="stories-search"
            placeholder="Search articles…"
            aria-label="Search football articles"
            autocomplete="off"
            value="${searchQuery}"
          />
        </div>

        <!-- Article grid -->
        <div class="stories__grid" id="stories-grid" aria-live="polite" aria-label="Articles">
          ${renderArticleGrid(articles)}
        </div>

      </div>
    </section>
  `;
}

function renderArticleGrid(filteredArticles) {
  if (filteredArticles.length === 0) {
    return `
      <div class="stories__empty" role="status">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="2"/>
          <path d="M16 24h16M24 16v16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <p>No articles found. Try a different search or category.</p>
      </div>
    `;
  }

  const featured = filteredArticles.find((a) => a.featured) || filteredArticles[0];
  const supporting = filteredArticles.filter((a) => a.id !== featured.id).slice(0, 3);

  return `
    ${renderFeaturedCard(featured)}
    ${supporting.map(renderSupportingCard).join('')}
  `;
}

function renderFeaturedCard(article) {
  return `
    <article class="article-card article-card--featured reveal" aria-label="${article.headline}">
      <div class="article-card__image">
        <img
          src="${article.image}"
          alt="${article.imageAlt}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&q=80&fit=crop'"
        />
      </div>
      <div class="article-card__body">
        <div class="category-badge">${article.category}</div>
        <h3 class="article-card__headline">${article.headline}</h3>
        <p class="article-card__excerpt">${article.excerpt}</p>
        <div class="article-card__footer">
          <div class="meta-row">
            <span>${article.author}</span>
            <span class="meta-dot">${article.date}</span>
            <span class="meta-dot">${article.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderSupportingCard(article) {
  return `
    <article class="article-card reveal" aria-label="${article.headline}">
      <div class="article-card__image">
        <img
          src="${article.image}"
          alt="${article.imageAlt}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&q=80&fit=crop'"
        />
      </div>
      <div class="article-card__body">
        <div class="category-badge">${article.category}</div>
        <h3 class="article-card__headline">${article.headline}</h3>
        <p class="article-card__excerpt">${article.excerpt}</p>
        <div class="article-card__footer">
          <div class="meta-row">
            <span>${article.author}</span>
            <span class="meta-dot">${article.date}</span>
            <span class="meta-dot">${article.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

function getFilteredArticles() {
  return articles.filter((article) => {
    const matchesCategory =
      activeCategory === 'All Stories' || article.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      article.headline.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });
}

export function initStories() {
  // ── Category filter ──
  document.getElementById('category-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;

    activeCategory = btn.dataset.category;

    document.querySelectorAll('.filter-btn').forEach((b) => {
      const isActive = b.dataset.category === activeCategory;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });

    updateGrid();
  });

  // ── Search ──
  document.getElementById('stories-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    updateGrid();
  });
}

function updateGrid() {
  const grid = document.getElementById('stories-grid');
  if (!grid) return;

  const filtered = getFilteredArticles();
  grid.innerHTML = renderArticleGrid(filtered);

  // Re-trigger scroll-reveal for new cards
  grid.querySelectorAll('.reveal').forEach((el) => {
    el.classList.add('is-visible');
  });
}

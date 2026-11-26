import { fixtures, standings, competitions } from '../data/fixtures.js';

let activeTab = 'fixtures'; // 'fixtures' | 'results'
let activeComp = 'all';

export function renderMatchCentre() {
  return `
    <section class="section matchcentre" id="match-centre" aria-labelledby="mc-heading">
      <div class="container">

        <!-- Header -->
        <div class="matchcentre__header">
          <div class="section-label section-label--light">Match Centre</div>
          <h2 class="section-title" id="mc-heading">Your matchday<br>starts here.</h2>
        </div>

        <!-- Sample data notice -->
        <div class="mc-sample-notice" role="note" aria-label="Sample data notice">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.2"/>
            <path d="M7 5v4M7 10h.01" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
          </svg>
          Sample fixtures for demonstration. Connect a football data API for live data.
        </div>

        <!-- Tabs -->
        <div class="matchcentre__tabs" role="tablist" aria-label="Fixtures or Results">
          <button
            class="mc-tab${activeTab === 'fixtures' ? ' is-active' : ''}"
            data-tab="fixtures"
            role="tab"
            aria-selected="${activeTab === 'fixtures'}"
            aria-controls="mc-panel"
            id="tab-fixtures"
          >
            Upcoming Fixtures
          </button>
          <button
            class="mc-tab${activeTab === 'results' ? ' is-active' : ''}"
            data-tab="results"
            role="tab"
            aria-selected="${activeTab === 'results'}"
            aria-controls="mc-panel"
            id="tab-results"
          >
            Recent Results
          </button>
        </div>

        <!-- Competition filter -->
        <div class="matchcentre__competitions" role="group" aria-label="Filter by competition" id="comp-filters">
          <button class="comp-btn${activeComp === 'all' ? ' is-active' : ''}" data-comp="all" aria-pressed="${activeComp === 'all'}">All</button>
          ${competitions
            .map(
              (c) =>
                `<button class="comp-btn${activeComp === c.id ? ' is-active' : ''}" data-comp="${c.id}" aria-pressed="${activeComp === c.id}">
                  ${c.flag} ${c.label}
                </button>`
            )
            .join('')}
        </div>

        <!-- Body: fixtures + standings -->
        <div class="matchcentre__body">
          <div id="mc-panel" role="tabpanel" aria-labelledby="tab-${activeTab}">
            ${renderFixtureList()}
          </div>

          <!-- League table sidebar -->
          <aside aria-label="Premier League standings (sample)">
            <div class="standings-table">
              <div class="standings-header">
                <span>🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League – Sample Standings</span>
              </div>
              <div class="standings-row" aria-hidden="true" style="font-size:0.65rem;color:rgba(245,246,241,0.3);padding-block:0.3rem 0.3rem;">
                <span>#</span><span>Club</span><span>P</span><span>W</span><span>D</span><span>L</span><span>Pts</span>
              </div>
              ${standings
                .map(
                  (row) => `
                  <div class="standings-row${row.pos <= 3 ? ' standings-row--top3' : ''}" aria-label="${row.team}: ${row.pts} points">
                    <span class="standings-pos">${row.pos}</span>
                    <span class="standings-team">${row.team}</span>
                    <span class="standings-num">${row.p}</span>
                    <span class="standings-num">${row.w}</span>
                    <span class="standings-num">${row.d}</span>
                    <span class="standings-num">${row.l}</span>
                    <span class="standings-pts">${row.pts}</span>
                  </div>`
                )
                .join('')}
            </div>
          </aside>
        </div>

      </div>
    </section>
  `;
}

function renderFixtureList() {
  const type = activeTab === 'fixtures' ? 'upcoming' : 'result';
  const filtered = fixtures.filter(
    (f) => f.status === type && (activeComp === 'all' || f.competition === activeComp)
  );

  if (filtered.length === 0) {
    return `<div class="stories__empty" role="status" style="color:rgba(245,246,241,0.4);">No ${type === 'upcoming' ? 'upcoming fixtures' : 'recent results'} for this competition.</div>`;
  }

  return `
    <div class="fixture-list" role="list">
      ${filtered.map(renderFixtureCard).join('')}
    </div>
  `;
}

function renderFixtureCard(fixture) {
  const isResult = fixture.status === 'result';

  const homeCrest = fixture.homeCrest
    ? `<img src="${fixture.homeCrest}" alt="${fixture.homeTeam} crest" class="fixture-crest" loading="lazy" onerror="this.style.display='none'">`
    : `<div class="fixture-crest-placeholder" aria-hidden="true">${fixture.homeShort}</div>`;

  const awayCrest = fixture.awayCrest
    ? `<img src="${fixture.awayCrest}" alt="${fixture.awayTeam} crest" class="fixture-crest" loading="lazy" onerror="this.style.display='none'">`
    : `<div class="fixture-crest-placeholder" aria-hidden="true">${fixture.awayShort}</div>`;

  return `
    <div
      class="fixture-card fixture-status--${fixture.status}"
      role="listitem"
      aria-label="${fixture.homeTeam} vs ${fixture.awayTeam}${isResult ? `, ${fixture.homeScore}–${fixture.awayScore}` : `, ${fixture.date} ${fixture.time}`}"
    >
      <!-- Home team -->
      <div class="fixture-team">
        ${homeCrest}
        <span class="fixture-name">${fixture.homeTeam}</span>
      </div>

      <!-- Centre -->
      <div class="fixture-centre">
        ${
          isResult
            ? `<div class="fixture-score">
                <span>${fixture.homeScore}</span>
                <span class="fixture-score-dash">–</span>
                <span>${fixture.awayScore}</span>
              </div>`
            : `<div class="fixture-score">
                <span class="fixture-score-dash" style="font-size:1.5rem;">VS</span>
              </div>`
        }
        <div class="fixture-time">${fixture.time}</div>
        <div class="fixture-date">${fixture.date}</div>
      </div>

      <!-- Away team -->
      <div class="fixture-team fixture-team--away">
        <span class="fixture-name">${fixture.awayTeam}</span>
        ${awayCrest}
      </div>
    </div>
  `;
}

export function initMatchCentre() {
  // ── Tab switching ──
  document.querySelectorAll('.mc-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.tab;
      document.querySelectorAll('.mc-tab').forEach((t) => {
        const isActive = t.dataset.tab === activeTab;
        t.classList.toggle('is-active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      updateFixtures();
    });
  });

  // ── Competition filter ──
  document.getElementById('comp-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-comp]');
    if (!btn) return;
    activeComp = btn.dataset.comp;
    document.querySelectorAll('.comp-btn').forEach((b) => {
      const isActive = b.dataset.comp === activeComp;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });
    updateFixtures();
  });
}

function updateFixtures() {
  const panel = document.getElementById('mc-panel');
  if (!panel) return;
  panel.innerHTML = renderFixtureList();
}

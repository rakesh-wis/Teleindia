/* ==========================================================================
   Clients & Partners Page Specific JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('clients');

  const data = window.TELEINDIA_DATA;
  if (!data || !data.clientsEcosystem) return;

  const heroStats = document.getElementById('clients-hero-stats');
  if (heroStats) {
    const subsea = data.services?.find((s) => s.id === 'submarine');
    const cableCount = subsea?.cableSystems
      ? subsea.cableSystems.international.length + subsea.cableSystems.other.length
      : null;
    const rr = (data.recognitions || []).find((r) => /RapidRatings/i.test(r.title));
    heroStats.innerHTML = `
      <div class="client-stat-pill">
        <p class="font-display text-xl font-extrabold text-white">${data.company.foundedYear}</p>
        <p class="text-[11px] text-ti-muted">Serving Since</p>
      </div>
      <div class="client-stat-pill">
        <p class="font-display text-xl font-extrabold text-ti-highlight">${cableCount ? `${cableCount}+` : '—'}</p>
        <p class="text-[11px] text-ti-muted">Cable Systems</p>
      </div>
      <div class="client-stat-pill">
        <p class="font-display text-xl font-extrabold text-white">${rr?.badge?.replace('Score: ', '') || '95/100'}</p>
        <p class="text-[11px] text-ti-muted">RapidRatings</p>
      </div>
    `;
  }

  const filterBar = document.getElementById('clients-filter-bar');
  const grid = document.getElementById('clients-ecosystem-grid');
  const paginationEl = document.getElementById('clients-pagination');
  const sectors = ['All', ...new Set(data.clientsEcosystem.map(c => c.sector))];
  let activeSector = 'All';
  let currentPage = 1;
  const PER_PAGE = 3;

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = sectors.map(sec => `
      <button type="button" class="client-filter-btn ${sec === activeSector ? 'active' : ''}" data-sector="${sec}">${sec}</button>
    `).join('');
  }

  function renderClients() {
    if (!grid) return;
    const list = activeSector === 'All'
      ? data.clientsEcosystem
      : data.clientsEcosystem.filter(c => c.sector === activeSector);

    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: list,
      page: currentPage,
      perPage: PER_PAGE,
      containerEl: paginationEl,
      scrollTargetEl: grid,
      itemLabel: 'partners',
      onPageChange: (nextPage) => {
        currentPage = nextPage;
        renderClients();
      }
    });
    currentPage = safePage;

    grid.innerHTML = pageItems.map((item, idx) => `
      <article class="glass-card flex flex-col justify-between group" data-reveal="up" data-delay="${(idx % 3) * 70}">
        <div>
          <div class="ti-card-media h-48">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-ti-blue text-white text-xs font-semibold shadow-sm">${item.sector}</span>
              <span class="px-2.5 py-1 rounded-md bg-ti-navy/85 backdrop-blur font-mono-tech text-[11px] text-ti-green border border-white/10">${item.region}</span>
            </div>
            <h3 class="absolute bottom-3.5 left-4 right-4 font-display text-xl font-bold text-white leading-snug">${item.name}</h3>
          </div>

          <div class="p-6 sm:p-7">
            <p class="text-xs font-mono-tech uppercase tracking-wider font-bold text-ti-highlight">${item.engagement}</p>
            <p class="mt-2.5 text-sm text-ti-muted leading-relaxed">${item.summary}</p>
            <ul class="mt-4 pt-4 border-t border-white/10 space-y-2">
              ${item.highlights.map(h => `
                <li class="flex items-start gap-2 text-xs text-ti-muted font-medium">
                  <span class="text-ti-highlight mt-0.5 shrink-0">${TeleindiaUI.icon('check')}</span>
                  <span>${h}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
        <div class="mx-6 sm:mx-7 mb-6 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-ti-accent">
          <a href="projects.html" class="hover:text-ti-highlight transition-colors">View Related Projects &rarr;</a>
          <a href="contact.html" class="px-3 py-1.5 rounded-lg glass-panel hover:border-ti-accent/40 transition-colors">Partner With Us</a>
        </div>
      </article>
    `).join('');
    TeleindiaUI.initScrollReveals(grid);
  }

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sector]');
      if (!btn) return;
      activeSector = btn.getAttribute('data-sector');
      currentPage = 1;
      renderFilters();
      renderClients();
    });
  }

  // Render Submarine Cable References
  const subsea = data.services.find(s => s.id === 'submarine');
  const intlWrap = document.getElementById('clients-subsea-intl');
  const otherWrap = document.getElementById('clients-subsea-other');
  if (subsea && subsea.cableSystems) {
    if (intlWrap) {
      intlWrap.innerHTML = subsea.cableSystems.international.map(c => `
        <span class="cable-pill px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 font-mono-tech text-xs font-bold text-white">${c}</span>
      `).join('');
    }
    if (otherWrap) {
      otherWrap.innerHTML = subsea.cableSystems.other.map(c => `
        <span class="cable-pill px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 font-mono-tech text-xs font-semibold text-sky-200">${c}</span>
      `).join('');
    }
  }

  renderFilters();
  renderClients();
});

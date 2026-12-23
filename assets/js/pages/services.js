/* ==========================================================================
   Services Listing Page Specific JavaScript - Interactive Glass UI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('services');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const grid = document.getElementById('services-listing-grid');
  const paginationEl = document.getElementById('services-pagination');
  const filterWrap = document.getElementById('services-filter-bar');
  const searchInput = document.getElementById('services-search-input');
  const countBadge = document.getElementById('services-count-badge');

  const categories = ['All', ...new Set(data.services.map(s => s.category))];
  let activeCat = 'All';
  let searchQuery = '';
  let currentPage = 1;
  const PER_PAGE = 4;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function bindGlassTilt(scope = document) {
    if (prefersReduced || !finePointer) return;
    scope.querySelectorAll('.svc-glass-card, .svc-stage-tile').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const nx = px / rect.width - 0.5;
        const ny = py / rect.height - 0.5;
        card.style.setProperty('--mx', `${px.toFixed(1)}px`);
        card.style.setProperty('--my', `${py.toFixed(1)}px`);
        card.style.setProperty('--rx', `${(-ny * 3.6).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 3.6).toFixed(2)}deg`);
        card.classList.add('svc-tilt-active');
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('svc-tilt-active');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  function renderFilters() {
    if (!filterWrap) return;
    filterWrap.innerHTML = categories.map(cat => `
      <button type="button" class="service-filter-btn ${cat === activeCat ? 'active' : ''}" data-cat="${cat}">
        ${cat}
      </button>
    `).join('');
  }

  function renderGrid() {
    if (!grid) return;
    const q = searchQuery.trim().toLowerCase();
    const list = data.services.filter(s => {
      const matchCat = activeCat === 'All' || s.category === activeCat;
      const matchQuery = !q
        || s.name.toLowerCase().includes(q)
        || s.heroTitle.toLowerCase().includes(q)
        || s.shortDesc.toLowerCase().includes(q)
        || s.capabilities.some(c => c.title.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });

    if (countBadge) {
      countBadge.textContent = `${list.length} ${list.length === 1 ? 'Solution' : 'Solutions'}`;
    }

    if (!list.length) {
      if (paginationEl) paginationEl.innerHTML = '';
      grid.innerHTML = `
        <div class="col-span-full svc-glass-card p-10 text-center space-y-3">
          <p class="font-display text-lg font-bold text-white">No matching services found</p>
          <p class="text-sm text-ti-muted">Try clearing your search filter or selecting "All" categories.</p>
        </div>
      `;
      return;
    }

    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: list,
      page: currentPage,
      perPage: PER_PAGE,
      containerEl: paginationEl,
      scrollTargetEl: grid,
      itemLabel: 'solutions',
      onPageChange: (nextPage) => {
        currentPage = nextPage;
        renderGrid();
      }
    });
    currentPage = safePage;

    grid.innerHTML = pageItems.map((svc, idx) => {
      const previewCaps = svc.capabilities.slice(0, 4);
      const extraCaps = Math.max(0, svc.capabilities.length - previewCaps.length);
      return `
      <article class="svc-glass-card ${idx % 2 === 1 ? 'svc-glass-card--green' : ''} flex flex-col justify-between group" data-reveal="up" data-delay="${(idx % 2) * 80}">
        <div>
          <a href="service-detail.html?service=${svc.id}" class="ti-card-media h-52 sm:h-56 block">
            <img src="${svc.image}" alt="${svc.name}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-md border border-white/25 text-white">${svc.category}</span>
            </div>
          </a>

          <div class="px-6 sm:px-7 pb-5">
            <div class="-mt-6 mb-3 relative z-10 flex items-center justify-between">
              <span class="ti-card-float-icon border-2 border-white/75 shadow-lg">
                ${TeleindiaUI.icon(svc.icon)}
              </span>
              <span class="px-3 py-1 rounded-full bg-ti-highlight/15 border border-ti-highlight/30 text-[11px] font-semibold text-ti-highlight">
                ${svc.capabilities.length} Capabilities
              </span>
            </div>
            <a href="service-detail.html?service=${svc.id}">
              <h3 class="font-display text-xl font-bold text-white group-hover:text-ti-accent transition-colors leading-snug">${svc.name}</h3>
            </a>
            <p class="mt-1.5 text-sm font-semibold text-ti-accent">${svc.heroTitle}</p>
            <p class="mt-2.5 text-sm text-ti-muted leading-relaxed">${svc.shortDesc}</p>

            <div class="mt-4 flex flex-wrap gap-1.5">
              ${previewCaps.map(c => `<span class="svc-cap-chip"><span class="w-1.5 h-1.5 rounded-full bg-ti-highlight"></span>${c.title}</span>`).join('')}
              ${extraCaps > 0 ? `<span class="svc-cap-chip text-ti-accent">+${extraCaps} more</span>` : ''}
            </div>
          </div>
        </div>

        <div class="mx-6 sm:mx-7 mb-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <span class="text-xs font-semibold text-ti-muted">${svc.capabilities.length} Capabilities &middot; ${svc.deliverables.length} Key Areas</span>
          <a href="service-detail.html?service=${svc.id}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-ti-accent hover:text-ti-highlight transition-colors shrink-0">
            <span>View Details</span>
            ${TeleindiaUI.icon('arrow-right')}
          </a>
        </div>
      </article>
    `;
    }).join('');

    TeleindiaUI.initScrollReveals(grid);
    bindGlassTilt(grid);
  }

  if (filterWrap) {
    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat');
      currentPage = 1;
      renderFilters();
      renderGrid();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      currentPage = 1;
      renderGrid();
    });
  }

  renderFilters();
  renderGrid();
  bindGlassTilt(document);
});

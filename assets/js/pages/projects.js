/* ==========================================================================
   Projects Listing Page Specific JavaScript - Compact Modern Cards & Motion
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('projects');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const filterWrap = document.getElementById('projects-filter-bar');
  const countBadge = document.getElementById('projects-count-badge');
  const grid = document.getElementById('projects-listing-grid');
  const paginationEl = document.getElementById('projects-pagination');
  const caseStudiesWrap = document.getElementById('projects-case-studies');
  const clientsStripWrap = document.getElementById('projects-clients-strip');

  const categories = [
    { slug: 'all', label: 'All Projects' },
    { slug: 'deployment', label: 'Telecom Network Projects' },
    { slug: 'mofn', label: 'Optical & IP Network Projects' },
    { slug: 'submarine', label: 'Submarine Network Projects' },
    { slug: 'enterprise', label: 'Enterprise & Data Network Projects' },
    { slug: 'managed', label: 'Network Operations & Managed Services' }
  ];

  let activeSlug = TeleindiaUI.getQueryParam('category') || 'all';
  if (!categories.some(c => c.slug === activeSlug)) activeSlug = 'all';
  let currentPage = 1;
  const PER_PAGE = 3;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function attachCardTilt(root = document) {
    if (prefersReducedMotion || !finePointer) return;
    root.querySelectorAll('.proj-anim-card').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--rx', `${(-ny * 4.2).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 4.2).toFixed(2)}deg`);
        card.classList.add('proj-tilt-active');
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('proj-tilt-active');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  function renderFilters() {
    if (!filterWrap) return;
    filterWrap.innerHTML = categories.map(c => `
      <button type="button" class="proj-filter-btn ${c.slug === activeSlug ? 'active' : ''}" data-proj-cat="${c.slug}">
        ${c.label}
      </button>
    `).join('');
  }

  function renderProjects() {
    if (!grid) return;
    const list = activeSlug === 'all'
      ? data.projects
      : data.projects.filter(p => p.categorySlug === activeSlug);

    if (countBadge) {
      countBadge.textContent = `${list.length} ${list.length === 1 ? 'Project' : 'Projects'}`;
    }

    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: list,
      page: currentPage,
      perPage: PER_PAGE,
      containerEl: paginationEl,
      scrollTargetEl: grid,
      itemLabel: 'projects',
      onPageChange: (nextPage) => {
        currentPage = nextPage;
        renderProjects();
      }
    });
    currentPage = safePage;

    grid.innerHTML = pageItems.map((proj, idx) => `
      <article class="glass-card proj-anim-card border-t-4 ${idx % 2 === 1 ? 'border-t-ti-highlight' : 'border-t-ti-accent'} flex flex-col justify-between group" data-reveal="up" data-delay="${(idx % 3) * 70}">
        <div>
          <a href="project-detail.html?project=${proj.id}" class="ti-card-media h-44 block">
            <img src="${proj.image}" alt="${proj.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full text-[11px] font-semibold bg-ti-green text-white shadow-sm">${proj.category}</span>
              <span class="px-2.5 py-1 rounded-md bg-ti-navy/85 backdrop-blur font-mono-tech text-[11px] text-sky-200 border border-white/10">${proj.year}</span>
            </div>
            <p class="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-slate-100 flex items-center gap-1.5">
              ${TeleindiaUI.icon('map-pin', 'w-3.5 h-3.5 text-ti-green shrink-0')}
              <span class="truncate">${proj.locations}</span>
            </p>
          </a>

          <div class="p-6 space-y-3.5">
            <div class="flex items-center gap-2 text-[11px] font-mono-tech font-semibold text-ti-blue">
              <span class="w-1.5 h-1.5 rounded-full bg-ti-green shrink-0"></span>
              <span class="truncate">${proj.technology || proj.category}</span>
            </div>

            <a href="project-detail.html?project=${proj.id}" class="block">
              <h3 class="font-display text-lg font-bold text-white group-hover:text-ti-accent transition-colors leading-snug line-clamp-2">${proj.title}</h3>
            </a>

            <p class="text-sm text-ti-muted leading-relaxed line-clamp-2">${proj.summary}</p>

            <div class="p-3 rounded-xl bg-ti-highlight/10 border border-ti-highlight/20 flex items-start gap-2">
              <span class="mt-0.5 text-ti-highlight shrink-0">${TeleindiaUI.icon('check', 'w-4 h-4')}</span>
              <p class="text-xs font-medium text-ti-muted leading-snug line-clamp-2">${proj.outcomes[0]}</p>
            </div>
          </div>
        </div>

        <div class="mx-6 mb-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${proj.cableTags.slice(0, 2).map(tag => `<span class="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-ti-accent text-[10px] font-mono-tech font-semibold">${tag}</span>`).join('')}
          </div>
          <a href="project-detail.html?project=${proj.id}" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-ti-accent hover:text-ti-highlight transition-colors shrink-0">
            <span>View Project</span>
            ${TeleindiaUI.icon('arrow-right')}
          </a>
        </div>
      </article>
    `).join('');
    TeleindiaUI.initScrollReveals(grid);
    attachCardTilt(grid);
  }

  // Render Featured Case Studies on Dark Band (Compact Dark Glass Cards)
  if (caseStudiesWrap) {
    const featuredIds = ['submarine-international-cables', 'mofn-hyperscale-corridor', 'tos-managed-noc-operations'];
    const featured = featuredIds.map(id => data.projects.find(p => p.id === id)).filter(Boolean);
    caseStudiesWrap.innerHTML = featured.map((proj, idx) => `
      <a href="project-detail.html?project=${proj.id}" class="proj-glass-dark-card proj-anim-card overflow-hidden flex flex-col justify-between group" data-reveal="up" data-delay="${idx * 70}">
        <div>
          <div class="ti-card-media h-44">
            <img src="${proj.image}" alt="${proj.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-ti-blue text-white text-xs font-semibold">Case Study</span>
            <span class="absolute bottom-3 left-4 text-[11px] font-mono-tech text-ti-green font-bold">${proj.year}</span>
          </div>
          <div class="p-6 space-y-2.5">
            <h3 class="font-display text-lg font-bold text-white group-hover:text-ti-green transition-colors leading-snug line-clamp-2">${proj.title}</h3>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">${proj.summary}</p>
          </div>
        </div>
        <div class="mx-6 mb-5 pt-3.5 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-sky-200 group-hover:text-ti-green transition-colors">
          <span class="truncate">${proj.country || proj.locations}</span>
          <span class="shrink-0">Read Case Study &rarr;</span>
        </div>
      </a>
    `).join('');
    TeleindiaUI.initScrollReveals(caseStudiesWrap);
    attachCardTilt(caseStudiesWrap);
  }

  // Render Approved Clients & Partners Strip
  if (clientsStripWrap && Array.isArray(data.clientsEcosystem)) {
    clientsStripWrap.innerHTML = data.clientsEcosystem.map((client, idx) => `
      <a href="clients.html" class="glass-card proj-anim-card p-5 sm:p-6 flex items-start gap-4 group" data-reveal="up" data-delay="${(idx % 3) * 60}">
        <div class="w-14 h-14 rounded-2xl overflow-hidden border border-white/15 shrink-0">
          <img src="${client.image}" alt="${client.name}" class="w-full h-full object-cover" loading="lazy" />
        </div>
        <div class="min-w-0">
          <span class="text-[10px] font-mono-tech font-bold uppercase tracking-wider text-ti-highlight">${client.sector}</span>
          <h3 class="font-display text-base font-bold text-white group-hover:text-ti-accent transition-colors leading-snug mt-0.5">${client.name}</h3>
          <p class="text-xs text-ti-muted mt-1 line-clamp-1">${client.engagement}</p>
        </div>
      </a>
    `).join('');
    TeleindiaUI.initScrollReveals(clientsStripWrap);
    attachCardTilt(clientsStripWrap);
  }

  const selectCategory = (slug) => {
    activeSlug = slug;
    currentPage = 1;
    renderFilters();
    renderProjects();
  };

  if (filterWrap) {
    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-proj-cat]');
      if (!btn) return;
      selectCategory(btn.getAttribute('data-proj-cat'));
    });
  }

  renderFilters();
  renderProjects();
  attachCardTilt(document);

  // Scroll Aurora Wave Parallax
  const projWaves = prefersReducedMotion ? [] : Array.from(document.querySelectorAll('.proj-page-shell .ti-aurora-wave'));
  if (projWaves.length) {
    let rafPending = false;
    const tickParallax = () => {
      rafPending = false;
      const vh = window.innerHeight || 800;
      projWaves.forEach((wave, i) => {
        const pRect = wave.parentElement ? wave.parentElement.getBoundingClientRect() : null;
        if (!pRect || pRect.bottom < -100 || pRect.top > vh + 100) return;
        const offset = ((pRect.top / vh) - 0.5) * (i % 2 === 0 ? 24 : -20);
        wave.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    };
    window.addEventListener('scroll', () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(tickParallax);
      }
    }, { passive: true });
    tickParallax();
  }
});

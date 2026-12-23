/* ==========================================================================
   Industries Listing Page Specific JavaScript - Rich Visual Cards
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('industries');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const grid = document.getElementById('industries-listing-grid');
  const paginationEl = document.getElementById('industries-pagination');
  let currentPage = 1;
  const PER_PAGE = 3;

  function renderIndustries() {
    if (!grid) return;
    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: data.industries,
      page: currentPage,
      perPage: PER_PAGE,
      containerEl: paginationEl,
      scrollTargetEl: grid,
      itemLabel: 'industries',
      onPageChange: (nextPage) => {
        currentPage = nextPage;
        renderIndustries();
      }
    });
    currentPage = safePage;

    grid.innerHTML = pageItems.map((ind, idx) => {
      const previewCaps = (ind.capabilities || []).slice(0, 3);
      const extraCaps = Math.max(0, (ind.capabilities || []).length - previewCaps.length);
      return `
      <article class="glass-card border-t-4 ${idx % 2 === 1 ? 'border-t-ti-highlight' : 'border-t-ti-accent'} flex flex-col justify-between group" data-reveal="up" data-delay="${(idx % 3) * 70}">
        <div>
          <a href="industry-detail.html?industry=${ind.id}" class="ti-card-media h-48 block">
            <img src="${ind.image}" alt="${ind.name}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-ti-blue text-white font-mono-tech text-xs font-bold">SECTOR</span>
              <span class="px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-ti-green">${ind.metrics[0].value}</span>
            </div>
          </a>

          <div class="px-6 sm:px-7 pb-4">
            <div class="-mt-6 mb-3 relative z-10 flex items-center justify-between">
              <span class="ti-card-float-icon border-2 border-white">
                ${TeleindiaUI.icon(ind.icon || 'layers')}
              </span>
              <span class="px-2.5 py-1 rounded-full bg-ti-highlight/10 border border-ti-highlight/25 text-[11px] font-semibold text-ti-highlight">
                ${(ind.capabilities || []).length} Capabilities
              </span>
            </div>
            <a href="industry-detail.html?industry=${ind.id}">
              <h3 class="font-display text-xl font-bold text-white group-hover:text-ti-accent transition-colors leading-snug">${ind.name}</h3>
            </a>
            <p class="mt-2 text-sm text-ti-muted leading-relaxed">${ind.shortDesc}</p>

            <div class="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
              ${previewCaps.map(c => `<span class="ind-cap-chip"><span class="w-1.5 h-1.5 rounded-full bg-ti-highlight"></span>${c.title}</span>`).join('')}
              ${extraCaps > 0 ? `<span class="ind-cap-chip text-ti-accent">+${extraCaps} more</span>` : ''}
            </div>
          </div>
        </div>

        <div class="mx-6 sm:mx-7 mb-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <span class="text-xs font-semibold text-ti-muted">${ind.relatedServices.length} Core Services</span>
          <a href="industry-detail.html?industry=${ind.id}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-ti-accent hover:text-ti-highlight transition-colors">
            <span>View Details</span>
            ${TeleindiaUI.icon('arrow-right')}
          </a>
        </div>
      </article>
    `;
    }).join('');
    TeleindiaUI.initScrollReveals(grid);
  }

  renderIndustries();

  // Interactive Glass Spotlight & Sector Beacon Pulse for Our Industry Approach CTA
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  const approachSection = document.querySelector('.ind-approach-glass');
  const approachCard = document.querySelector('.ind-approach__card');

  if (!prefersReduced && finePointer && approachSection) {
    approachSection.addEventListener('mousemove', (e) => {
      const rect = approachSection.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      approachSection.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
      approachSection.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      approachSection.classList.add('ind-tilt-active');
    });
    approachSection.addEventListener('mouseleave', () => {
      approachSection.classList.remove('ind-tilt-active');
    });
  }

  if (!prefersReduced && finePointer && approachCard) {
    approachCard.addEventListener('mousemove', (e) => {
      const rect = approachCard.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      approachCard.style.setProperty('--rx', `${(-ny * 4.2).toFixed(2)}deg`);
      approachCard.style.setProperty('--ry', `${(nx * 4.2).toFixed(2)}deg`);
    });
    approachCard.addEventListener('mouseleave', () => {
      approachCard.style.removeProperty('--rx');
      approachCard.style.removeProperty('--ry');
    });
  }

  const nodePills = Array.from(document.querySelectorAll('.ind-node-pill'));
  if (nodePills.length && !prefersReduced) {
    let litIdx = 0;
    const setLit = (idx) => nodePills.forEach((p, i) => p.classList.toggle('is-lit', i === idx));
    setLit(0);
    let nodeTimer = setInterval(() => {
      litIdx = (litIdx + 1) % nodePills.length;
      setLit(litIdx);
    }, 2400);

    nodePills.forEach((pill, i) => {
      pill.addEventListener('mouseenter', () => {
        clearInterval(nodeTimer);
        setLit(i);
      });
      pill.addEventListener('mouseleave', () => {
        clearInterval(nodeTimer);
        litIdx = i;
        nodeTimer = setInterval(() => {
          litIdx = (litIdx + 1) % nodePills.length;
          setLit(litIdx);
        }, 2400);
      });
    });
  }
});

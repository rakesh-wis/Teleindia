/* ==========================================================================
   Awards & Recognition Page Specific JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  // Render Flagship Recognitions with Visual Cards
  const recGrid = document.getElementById('awards-recognitions-grid');
  const recVisuals = [
    { img: 'assets/images/vis-global-hubs.svg', link: 'news-detail.html?slug=ecovadis-committed-2025', tag: 'Sustainability' },
    { img: 'assets/images/telecom-tower-field.jpg', link: 'news-detail.html?slug=iso-27001-2022-bizsafe-level3-compliance', tag: 'Safety Excellence' },
    { img: 'assets/images/vis-consulting-audit.svg', link: 'news-detail.html?slug=rapidratings-95-financial-health', tag: 'Financial Strength' }
  ];

  if (recGrid && data.recognitions) {
    recGrid.innerHTML = data.recognitions.map((rec, idx) => {
      const meta = recVisuals[idx] || recVisuals[0];
      return `
        <article class="ti-card-rich flex flex-col justify-between group" data-reveal="up" data-delay="${idx * 80}">
          <div>
            <div class="ti-card-media h-48">
              <img src="${meta.img}" alt="${rec.title}" loading="lazy" />
              <div class="ti-card-media-overlay"></div>
              <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span class="px-3 py-1 rounded-full bg-ti-green text-white text-xs font-bold shadow">${rec.badge}</span>
                <span class="px-2.5 py-1 rounded-md bg-ti-navy/85 backdrop-blur font-mono-tech text-[11px] text-sky-200">${meta.tag}</span>
              </div>
            </div>
            <div class="p-6 sm:p-7">
              <div class="-mt-10 mb-3 relative z-10 inline-flex">
                <span class="ti-card-float-icon border-2 border-white">
                  ${TeleindiaUI.icon('award')}
                </span>
              </div>
              <h3 class="font-display text-xl font-bold text-white group-hover:text-ti-accent transition-colors leading-snug">${rec.title}</h3>
              <p class="mt-2.5 text-sm text-ti-muted leading-relaxed">${rec.desc}</p>
            </div>
          </div>
          <div class="mx-6 sm:mx-7 mb-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <span class="text-xs font-semibold text-ti-highlight">Verified Assessment</span>
            <a href="${meta.link}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-ti-accent hover:text-ti-highlight">
              <span>Read Details</span>
              ${TeleindiaUI.icon('arrow-right')}
            </a>
          </div>
        </article>
      `;
    }).join('');
    TeleindiaUI.initScrollReveals(recGrid);
  }

  // Filterable ISO Certifications Matrix
  const filterBar = document.getElementById('awards-iso-filter');
  const isoGrid = document.getElementById('awards-iso-grid');

  const groups = ['All', ...new Set(data.certifications.map(c => c.group))];
  let activeGroup = 'All';

  function renderIsoFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = groups.map(g => `
      <button type="button" class="award-filter-btn ${g === activeGroup ? 'active' : ''}" data-iso-group="${g}">${g}</button>
    `).join('');
  }

  function renderIsoGrid() {
    if (!isoGrid) return;
    const list = activeGroup === 'All'
      ? data.certifications
      : data.certifications.filter(c => c.group === activeGroup);

    isoGrid.innerHTML = list.map((cert, idx) => `
      <div class="ti-card iso-matrix-card p-6 flex flex-col justify-between" data-reveal="up" data-delay="${(idx % 4) * 55}">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-ti-muted">${cert.group}</span>
            <span class="w-7 h-7 rounded-lg bg-ti-highlight/15 text-ti-highlight flex items-center justify-center shrink-0">${TeleindiaUI.icon('shield-check')}</span>
          </div>
          <h3 class="font-mono-tech text-lg font-bold text-ti-accent">${cert.code}</h3>
          <p class="text-sm text-white/90 mt-1.5 font-medium leading-relaxed">${cert.name}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-ti-highlight font-semibold">
          <span>Active Compliance Standard</span>
          <span>&check;</span>
        </div>
      </div>
    `).join('');
    TeleindiaUI.initScrollReveals(isoGrid);
  }

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-iso-group]');
      if (!btn) return;
      activeGroup = btn.getAttribute('data-iso-group');
      renderIsoFilters();
      renderIsoGrid();
    });
  }

  renderIsoFilters();
  renderIsoGrid();
});

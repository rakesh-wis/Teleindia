/* ==========================================================================
   Blog Listing Page Specific JavaScript - Rich Editorial Visual Cards
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const featuredMount = document.getElementById('blog-featured-mount');
  const tagBar = document.getElementById('blog-tag-bar');
  const searchInput = document.getElementById('blog-search-input');
  const grid = document.getElementById('blog-listing-grid');

  const allTags = ['All', ...new Set(data.blogPosts.flatMap(p => p.tags))];
  let activeTag = 'All';
  let searchQuery = '';

  // Render Featured Article with Visual Banner
  if (featuredMount && data.blogPosts.length) {
    const feat = data.blogPosts[0];
    featuredMount.innerHTML = `
      <a href="blog-detail.html?slug=${feat.slug}" class="blog-featured-card block text-white" data-reveal="up">
        <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div class="lg:col-span-5 relative min-h-[240px]">
            <img src="${feat.image}" alt="${feat.title}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-[#0F2B52]/55 to-[#0F2B52] hidden lg:block"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-[#0F2B52] to-transparent lg:hidden"></div>
            <span class="absolute top-4 left-4 ti-badge ti-badge--highlight">Featured Insight</span>
          </div>
          <div class="lg:col-span-7 p-7 sm:p-10 space-y-4">
            <div class="flex flex-wrap items-center gap-3 text-xs font-mono-tech text-ti-muted">
              <span>${feat.date}</span>
              <span class="text-white/30">&bull;</span>
              <span>${feat.readTime}</span>
            </div>
            <h2 class="font-display text-xl sm:text-2xl font-bold leading-tight">${feat.title}</h2>
            <p class="text-ti-muted text-sm sm:text-base leading-relaxed">${feat.excerpt}</p>
            <ul class="space-y-1.5 pt-2 text-xs text-ti-muted">
              ${feat.highlights.slice(0, 2).map(h => `<li class="flex items-start gap-2"><span class="text-ti-highlight mt-0.5">&bull;</span><span>${h}</span></li>`).join('')}
            </ul>
            <div class="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-ti-accent">
              <span>Read Full Article</span>
              ${TeleindiaUI.icon('arrow-right')}
            </div>
          </div>
        </div>
      </a>
    `;
    TeleindiaUI.initScrollReveals(featuredMount);
  }

  function renderTags() {
    if (!tagBar) return;
    tagBar.innerHTML = allTags.map(t => `
      <button type="button" class="blog-tag-btn ${t === activeTag ? 'active' : ''}" data-blog-tag="${t}">${t}</button>
    `).join('');
  }

  function renderPosts() {
    if (!grid) return;
    const paginationEl = document.getElementById('blog-pagination');
    const filtered = data.blogPosts.filter(p => {
      const matchTag = activeTag === 'All' || p.tags.includes(activeTag);
      const q = searchQuery.trim().toLowerCase();
      const matchQuery = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
      return matchTag && matchQuery;
    });

    if (!filtered.length) {
      if (paginationEl) paginationEl.innerHTML = '';
      grid.innerHTML = `<div class="col-span-full glass-card p-10 text-center text-ti-muted">No articles match your current filter. Try clearing the search or selecting "All".</div>`;
      return;
    }

    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: filtered,
      page: window._blogPage || 1,
      perPage: 3,
      containerEl: paginationEl,
      scrollTargetEl: grid,
      itemLabel: 'articles',
      onPageChange: (nextPage) => {
        window._blogPage = nextPage;
        renderPosts();
      }
    });
    window._blogPage = safePage;

    grid.innerHTML = pageItems.map((post, idx) => TeleindiaUI.renderBlogCard(post, idx % 3)).join('');
    TeleindiaUI.initScrollReveals(grid);
  }

  if (tagBar) {
    tagBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-blog-tag]');
      if (!btn) return;
      activeTag = btn.getAttribute('data-blog-tag');
      window._blogPage = 1;
      renderTags();
      renderPosts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      window._blogPage = 1;
      renderPosts();
    });
  }

  renderTags();
  renderPosts();
});

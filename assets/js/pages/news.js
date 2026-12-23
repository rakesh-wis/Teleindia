/* ==========================================================================
   News Listing Page Specific JavaScript - Rich Pressroom Cards
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const filterBar = document.getElementById('news-filter-bar');
  const grid = document.getElementById('news-listing-grid');
  const paginationEl = document.getElementById('news-pagination');

  const filterMap = [
    { key: 'all', label: 'All Updates' },
    { key: 'news', label: 'News & Announcements', match: 'News & Announcements' },
    { key: 'events', label: 'Events & Engagements', match: 'Events & Engagements' },
    { key: 'awards', label: 'Awards & Recognition', match: 'Awards & Recognition' }
  ];

  let activeKey = TeleindiaUI.getQueryParam('filter') || 'all';
  if (!filterMap.some(f => f.key === activeKey)) activeKey = 'all';
  let currentPage = 1;
  const PER_PAGE = 3;

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = filterMap.map(f => `
      <button type="button" class="news-filter-btn ${f.key === activeKey ? 'active' : ''}" data-news-filter="${f.key}">
        ${f.label}
      </button>
    `).join('');
  }

  function renderNews() {
    if (!grid) return;
    const selected = filterMap.find(f => f.key === activeKey);
    const list = activeKey === 'all'
      ? data.newsItems
      : data.newsItems.filter(n => n.category === selected.match);

    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: list,
      page: currentPage,
      perPage: PER_PAGE,
      containerEl: paginationEl,
      scrollTargetEl: grid,
      itemLabel: 'announcements',
      onPageChange: (nextPage) => {
        currentPage = nextPage;
        renderNews();
      }
    });
    currentPage = safePage;

    grid.innerHTML = pageItems.map((item, idx) => TeleindiaUI.renderNewsCard(item, idx % 3, 'h2')).join('');
    TeleindiaUI.initScrollReveals(grid);
  }

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-news-filter]');
      if (!btn) return;
      activeKey = btn.getAttribute('data-news-filter');
      currentPage = 1;
      renderFilters();
      renderNews();
    });
  }

  renderFilters();
  renderNews();
});

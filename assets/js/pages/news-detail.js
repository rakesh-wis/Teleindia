/* ==========================================================================
   News Detail Page Specific JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const slug = TeleindiaUI.getQueryParam('slug') || data.newsItems[0].slug;
  const item = data.newsItems.find(n => n.slug === slug) || data.newsItems[0];

  document.title = `${item.title} | Teleindia Newsroom`;

  document.getElementById('nd-breadcrumb').textContent = item.category;
  document.getElementById('nd-category').textContent = item.category;
  document.getElementById('nd-date').textContent = item.date;
  document.getElementById('nd-location').textContent = item.location;
  document.getElementById('nd-badge').textContent = item.badge;
  document.getElementById('nd-title').textContent = item.title;
  document.getElementById('nd-summary').textContent = item.summary;
  const coverImg = document.getElementById('nd-cover-image');
  if (coverImg && item.image) {
    coverImg.src = item.image;
    coverImg.alt = item.title;
  }

  document.getElementById('nd-highlights').innerHTML = item.highlights.map(h => `
    <li class="flex items-start gap-2.5 text-sm text-ti-muted">
      <span class="highlight-check">${TeleindiaUI.icon('check')}</span>
      <span>${h}</span>
    </li>
  `).join('');

  document.getElementById('nd-body').innerHTML = item.body.map(p => `<p>${p}</p>`).join('');

  const shareBtn = document.getElementById('nd-share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      TeleindiaUI.showToast('News release link copied to clipboard');
    });
  }

  const relMount = document.getElementById('nd-related');
  if (relMount) {
    const others = data.newsItems.filter(n => n.slug !== item.slug).slice(0, 3);
    relMount.innerHTML = others.map((n, idx) => TeleindiaUI.renderNewsCard(n, idx, 'h3')).join('');
    TeleindiaUI.initScrollReveals(relMount);
  }
});

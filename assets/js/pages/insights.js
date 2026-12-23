/* ==========================================================================
   Insights Hub Page Specific JavaScript - Rich Visual Cards & Motion
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function attachCardTilt(root = document) {
    if (prefersReducedMotion || !finePointer) return;
    root.querySelectorAll('.ins-anim-card').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--rx', `${(-ny * 4.2).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 4.2).toFixed(2)}deg`);
        card.classList.add('ins-tilt-active');
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('ins-tilt-active');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  // Render Blog Highlights with Visual Cards
  const blogGrid = document.getElementById('insights-blog-grid');
  if (blogGrid) {
    blogGrid.innerHTML = data.blogPosts.slice(0, 3).map((post, i) => `
      <a href="blog-detail.html?slug=${post.slug}" class="ti-card-rich ins-anim-card border-t-4 ${i % 2 === 0 ? 'border-t-ti-blue' : 'border-t-ti-green'} flex flex-col justify-between group" data-reveal="up" data-delay="${i * 70}">
        <div>
          <div class="ti-card-media h-44">
            <img src="${post.image}" alt="${post.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs">
              <span class="px-2.5 py-1 rounded-full bg-ti-blue text-white font-semibold">${post.category}</span>
              <span class="px-2.5 py-1 rounded-md bg-ti-navy/85 text-sky-200 font-mono-tech">${post.readTime}</span>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-lg font-bold text-white group-hover:text-ti-accent leading-snug">${post.title}</h3>
            <p class="text-sm text-ti-muted mt-2.5 leading-relaxed line-clamp-3">${post.excerpt}</p>
          </div>
        </div>
        <div class="mx-6 mb-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-ti-muted">
          <span>${post.date}</span>
          <span class="text-ti-accent font-semibold inline-flex items-center gap-1">Read Article ${TeleindiaUI.icon('arrow-right')}</span>
        </div>
      </a>
    `).join('');
    TeleindiaUI.initScrollReveals(blogGrid);
  }

  // Render News Highlights on Dark Sapphire Band
  const newsGrid = document.getElementById('insights-news-grid');
  if (newsGrid) {
    newsGrid.innerHTML = data.newsItems.slice(0, 3).map((item, i) => `
      <a href="news-detail.html?slug=${item.slug}" class="ins-glass-dark-card ins-anim-card overflow-hidden flex flex-col justify-between group" data-reveal="up" data-delay="${i * 70}">
        <div>
          <div class="ti-card-media h-44">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs">
              <span class="px-2.5 py-1 rounded-full bg-ti-green text-white font-semibold">${item.category}</span>
              <span class="px-2.5 py-1 rounded-md bg-ti-navy/85 text-slate-100 font-mono-tech">${item.date}</span>
            </div>
          </div>
          <div class="p-6">
            <span class="text-[11px] font-mono-tech uppercase tracking-wider text-ti-green font-bold">${item.badge}</span>
            <h3 class="font-display text-lg font-bold text-white mt-1 group-hover:text-ti-green transition-colors leading-snug">${item.title}</h3>
            <p class="text-sm text-slate-300 mt-2.5 leading-relaxed line-clamp-3">${item.summary}</p>
          </div>
        </div>
        <div class="mx-6 mb-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-slate-300">
          <span>${item.location}</span>
          <span class="text-sky-200 group-hover:text-ti-green font-semibold inline-flex items-center gap-1 transition-colors">Read Release ${TeleindiaUI.icon('arrow-right')}</span>
        </div>
      </a>
    `).join('');
    TeleindiaUI.initScrollReveals(newsGrid);
  }

  // Render Downloads with Varied Icons & Dark Brochure Visual Accent
  const dlIcons = ['book', 'clipboard-check', 'shield-check'];
  const dlGrid = document.getElementById('insights-downloads-grid');
  if (dlGrid) {
    dlGrid.innerHTML = data.downloads.map((dl, i) => `
      <div class="ti-card-rich ins-anim-card p-6 flex flex-col justify-between border-t-4 ${i % 2 === 0 ? 'border-t-ti-blue' : 'border-t-ti-green'} group" data-reveal="up" data-delay="${i * 70}">
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="ins-icon-chip">${TeleindiaUI.icon(dlIcons[i % dlIcons.length], 'w-5 h-5')}</span>
            <span class="ti-badge ti-badge--accent">${dl.type} &middot; ${dl.size}</span>
          </div>
          <h3 class="font-display text-lg font-bold text-white group-hover:text-ti-accent transition-colors">${dl.title}</h3>
          <p class="text-sm text-ti-muted mt-2 leading-relaxed">${dl.desc}</p>
        </div>
        <div class="mt-5 pt-4 border-t border-white/10">
          <button type="button" class="download-trigger inline-flex items-center gap-2 text-sm font-semibold text-ti-accent hover:text-ti-highlight transition-colors" data-dl-title="${dl.title}">
            ${TeleindiaUI.icon('download')}
            <span>Request / Download Resource</span>
          </button>
        </div>
      </div>
    `).join('');
    TeleindiaUI.initScrollReveals(dlGrid);

    dlGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.download-trigger');
      if (!btn) return;
      TeleindiaUI.showToast(`Preparing resource pack: ${btn.getAttribute('data-dl-title')}`);
    });
  }

  attachCardTilt(document);

  // Scroll Aurora Wave Parallax
  const insWaves = prefersReducedMotion ? [] : Array.from(document.querySelectorAll('.ins-page-shell .ti-aurora-wave'));
  if (insWaves.length) {
    let rafPending = false;
    const tickParallax = () => {
      rafPending = false;
      const vh = window.innerHeight || 800;
      insWaves.forEach((wave, i) => {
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

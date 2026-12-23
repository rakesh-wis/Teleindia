/* ==========================================================================
   Blog Detail Page Specific JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const slug = TeleindiaUI.getQueryParam('slug') || data.blogPosts[0].slug;
  const post = data.blogPosts.find(p => p.slug === slug) || data.blogPosts[0];

  document.title = `${post.title} | Teleindia Blog`;

  document.getElementById('bd-breadcrumb').textContent = post.category;
  document.getElementById('bd-category').textContent = post.category;
  document.getElementById('bd-readtime').textContent = post.readTime;
  document.getElementById('bd-date').textContent = post.date;
  document.getElementById('bd-title').textContent = post.title;
  document.getElementById('bd-excerpt').textContent = post.excerpt;
  document.getElementById('bd-author-name').textContent = post.author.name;
  document.getElementById('bd-author-role').textContent = post.author.role;
  const coverImg = document.getElementById('bd-cover-image');
  if (coverImg && post.image) {
    coverImg.src = post.image;
    coverImg.alt = post.title;
  }

  document.getElementById('bd-tags').innerHTML = post.tags.map(t => `
    <span class="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono-tech text-white">#${t}</span>
  `).join('');

  document.getElementById('bd-highlights').innerHTML = post.highlights.map(h => `
    <li class="flex items-start gap-2.5 text-sm text-ti-muted">
      <span class="highlight-check">${TeleindiaUI.icon('check')}</span>
      <span>${h}</span>
    </li>
  `).join('');

  const tocMount = document.getElementById('bd-toc');
  const bodyMount = document.getElementById('bd-sections');

  if (tocMount) {
    tocMount.innerHTML = post.sections.map((sec, idx) => `
      <a href="#sec-${idx}" class="article-toc-link">${idx + 1}. ${sec.heading}</a>
    `).join('');
  }

  if (bodyMount) {
    bodyMount.innerHTML = post.sections.map((sec, idx) => `
      <section id="sec-${idx}" class="scroll-mt-28 space-y-3" data-reveal="up">
        <h2 class="font-display text-2xl font-bold text-white">${sec.heading}</h2>
        <p>${sec.body}</p>
      </section>
    `).join('');
    TeleindiaUI.initScrollReveals(bodyMount);
  }

  const copyBtn = document.getElementById('bd-copy-link');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      TeleindiaUI.showToast('Article link copied to clipboard');
    });
  }

  const relatedMount = document.getElementById('bd-related');
  if (relatedMount) {
    const others = data.blogPosts.filter(p => p.slug !== post.slug).slice(0, 3);
    relatedMount.innerHTML = others.map((p, idx) => TeleindiaUI.renderBlogCard(p, idx)).join('');
    TeleindiaUI.initScrollReveals(relatedMount);
  }
});

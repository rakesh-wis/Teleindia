/* ==========================================================================
   Industry Detail Page — Frosted Glassmorphism & Animated Visuals
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('industries');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const slug = TeleindiaUI.getQueryParam('industry') || 'telecom-operators';
  const industry = data.industries.find(i => i.id === slug) || data.industries[0];

  document.title = `${industry.name} | Teleindia Industries`;

  const switcher = document.getElementById('industry-switcher-bar');
  if (switcher) {
    switcher.innerHTML = data.industries.map(ind => `
      <a href="industry-detail.html?industry=${ind.id}" class="industry-pill ${ind.id === industry.id ? 'active' : ''}">
        <span class="${ind.id === industry.id ? 'text-white' : 'text-ti-accent'}">${TeleindiaUI.icon(ind.icon || 'layers', 'w-4 h-4')}</span>
        <span>${ind.name}</span>
      </a>
    `).join('');
    const activePill = switcher.querySelector('.industry-pill.active');
    if (activePill) {
      requestAnimationFrame(() => {
        const targetLeft = activePill.offsetLeft - (switcher.clientWidth / 2) + (activePill.offsetWidth / 2);
        switcher.scrollTo({ left: Math.max(0, targetLeft), behavior: 'auto' });
      });
    }
  }

  const elBreadcrumb = document.getElementById('ind-breadcrumb');
  const elName = document.getElementById('ind-name');
  const elSubtitle = document.getElementById('ind-subtitle');
  const elOverview = document.getElementById('ind-overview');
  const elHeroBody = document.getElementById('ind-hero-body');
  const elHeroImg = document.getElementById('ind-hero-image');

  if (elBreadcrumb) elBreadcrumb.textContent = industry.name;
  if (elName) elName.textContent = industry.name;
  if (elSubtitle) elSubtitle.textContent = industry.heroSubtitle;
  if (elOverview) elOverview.textContent = industry.overview;
  if (elHeroBody) elHeroBody.textContent = industry.heroBody || '';

  const heroBgMap = {
    'telecom-operators': 'assets/images/telecom-tower-field.jpg',
    'oems-partners': 'assets/images/section-lifecycle-dark.jpg',
    'enterprise': 'assets/images/industries-hero-corporate.jpg',
    'bfsi': 'assets/images/mofn-datacenter.jpg',
    'utilities-infrastructure': 'assets/images/hero-banner-main.jpg'
  };
  if (elHeroImg) {
    elHeroImg.src = heroBgMap[industry.id] || industry.image;
    elHeroImg.alt = industry.name;
  }

  // Capabilities Grid (Symmetric Glass Cards, Zero Card Numbers, Zero Extra Copy)
  const capTitle = document.getElementById('ind-capabilities-title');
  const capCount = document.getElementById('ind-cap-count');
  const capGrid = document.getElementById('ind-capabilities-grid');
  const capabilities = industry.capabilities || [];
  const capIconPool = [industry.icon || 'layers', 'cpu', 'activity', 'zap', 'shield-check', 'target', 'globe', 'layers'];

  if (capTitle) capTitle.textContent = industry.capabilitiesTitle || `Our Capabilities for ${industry.name}`;
  if (capCount) capCount.textContent = `${capabilities.length} Capabilities`;

  if (capGrid) {
    capGrid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';

    capGrid.innerHTML = capabilities.map((cap, idx) => `
      <article class="id-cap-card ${idx % 2 === 1 ? 'id-cap-card--green' : ''} id-anim-card p-6 sm:p-7 flex flex-col justify-between group" data-reveal="up" data-delay="${(idx % 4) * 55}">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <span class="id-icon-chip">
              ${TeleindiaUI.icon(capIconPool[idx % capIconPool.length], 'w-5 h-5')}
            </span>
            <span class="w-2.5 h-2.5 rounded-full ${idx % 2 === 0 ? 'bg-ti-accent' : 'bg-ti-green'} animate-signal"></span>
          </div>
          <h3 class="font-display text-lg font-bold text-white group-hover:text-ti-accent transition-colors">${cap.title}</h3>
          <p class="mt-2.5 text-sm text-ti-muted leading-relaxed">${cap.desc}</p>
        </div>
      </article>
    `).join('');
    TeleindiaUI.initScrollReveals(capGrid);
  }

  // Our Approach (Dynamic Image Visual) & Closing Card
  const approachBgMap = {
    'telecom-operators': 'assets/images/ind-approach-telecom.jpg',
    'oems-partners': 'assets/images/ind-approach-oem.jpg',
    'enterprise': 'assets/images/ind-approach-enterprise.jpg',
    'bfsi': 'assets/images/ind-approach-bfsi.jpg',
    'utilities-infrastructure': 'assets/images/ind-approach-utilities.jpg'
  };
  const elApproachBg = document.getElementById('ind-approach-bg');
  if (elApproachBg) {
    elApproachBg.src = approachBgMap[industry.id] || 'assets/images/ind-approach-telecom.jpg';
    elApproachBg.alt = `${industry.name} approach`;
  }

  const appTitle = document.getElementById('ind-approach-title');
  const appParas = document.getElementById('ind-approach-paragraphs');
  const closeTitle = document.getElementById('ind-closing-title');
  const closeBody = document.getElementById('ind-closing-body');

  if (appTitle) appTitle.textContent = industry.approachTitle || 'Our Approach';
  if (appParas) {
    appParas.innerHTML = (industry.approachParagraphs || []).map(p => `<p>${p}</p>`).join('');
  }
  if (closeTitle) closeTitle.textContent = industry.closingTitle || '';
  if (closeBody) closeBody.textContent = industry.closingBody || '';

  // Relevant Services Cards (Unified Dark Glass Cards)
  const relWrap = document.getElementById('ind-related-services');
  if (relWrap) {
    const matched = data.services.filter(s => industry.relatedServices.includes(s.id));
    relWrap.innerHTML = matched.map((svc, idx) => `
      <a href="service-detail.html?service=${svc.id}" class="id-svc-card id-anim-card flex flex-col justify-between group" data-reveal="up" data-delay="${idx * 70}">
        <div>
          <div class="ti-card-media h-40">
            <img src="${svc.image}" alt="${svc.name}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[10px] font-mono-tech font-semibold text-white">${svc.category}</span>
          </div>
          <div class="px-5 pb-4">
            <div class="-mt-5 mb-2.5 relative z-10">
              <span class="ti-card-float-icon w-10 h-10 rounded-xl border-2 border-white/75">
                ${TeleindiaUI.icon(svc.icon, 'w-4 h-4')}
              </span>
            </div>
            <h3 class="font-display font-bold text-base text-white group-hover:text-ti-accent transition-colors leading-snug">${svc.name}</h3>
            <p class="text-xs text-ti-muted mt-2 leading-relaxed line-clamp-3">${svc.shortDesc}</p>
          </div>
        </div>
        <div class="mx-5 mb-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-ti-accent">
          <span>View Details</span>
          <span>&rarr;</span>
        </div>
      </a>
    `).join('');
    TeleindiaUI.initScrollReveals(relWrap);
  }

  // Interactive Glass Spotlight Glare + 3D Perspective Tilt
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  if (!prefersReducedMotion && finePointer) {
    document.querySelectorAll('.id-anim-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const nx = px / rect.width - 0.5;
        const ny = py / rect.height - 0.5;
        card.style.setProperty('--mx', `${px.toFixed(1)}px`);
        card.style.setProperty('--my', `${py.toFixed(1)}px`);
        card.style.setProperty('--rx', `${(-ny * 3.8).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 3.8).toFixed(2)}deg`);
        card.classList.add('id-tilt-active');
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('id-tilt-active');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  const idWaves = prefersReducedMotion ? [] : Array.from(document.querySelectorAll('.id-page-shell .ti-aurora-wave'));
  if (idWaves.length) {
    let rafPending = false;
    const tickParallax = () => {
      rafPending = false;
      const vh = window.innerHeight || 800;
      idWaves.forEach((wave, i) => {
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

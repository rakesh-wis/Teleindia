/* ==========================================================================
   Service Detail Page — Frosted Glassmorphism & Interactive UI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('services');

  const data = window.TELEINDIA_DATA;
  if (!data || !Array.isArray(data.services) || !data.services.length) return;

  const slug = TeleindiaUI.getQueryParam('service') || data.services[0].id;
  const service = data.services.find(s => s.id === slug) || data.services[0];

  document.title = `${service.name} | Teleindia Product & Services`;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function bindGlassTilt(scope = document) {
    if (prefersReducedMotion || !finePointer) return;
    scope.querySelectorAll('.sd-anim-card').forEach((card) => {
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
        card.style.setProperty('--rx', `${(-ny * 3.8).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 3.8).toFixed(2)}deg`);
        card.classList.add('sd-tilt-active');
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('sd-tilt-active');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  // Hero Fields
  const elBreadcrumb = document.getElementById('svc-breadcrumb');
  const elCategory = document.getElementById('svc-category');
  const elName = document.getElementById('svc-name');
  const elHeroTitle = document.getElementById('svc-hero-title');
  const elHeroLead = document.getElementById('svc-hero-lead');
  const elHeroBody = document.getElementById('svc-hero-body');
  const elHeroImage = document.getElementById('svc-hero-image');
  const elHeroIcon = document.getElementById('svc-hero-icon');
  const elHeroCaption = document.getElementById('svc-hero-card-caption');
  const elHeroKpis = document.getElementById('svc-hero-kpis');
  const elHeroCta = document.getElementById('svc-hero-cta');

  if (elBreadcrumb) elBreadcrumb.textContent = service.name;
  if (elCategory) elCategory.textContent = service.category;
  if (elName) elName.textContent = service.name;
  if (elHeroTitle) elHeroTitle.textContent = service.heroTitle;
  if (elHeroLead) elHeroLead.textContent = service.heroLead;
  if (elHeroBody) elHeroBody.textContent = service.heroBody;
  if (elHeroCta && service.ctaPrimaryLabel) elHeroCta.textContent = service.ctaPrimaryLabel;
  if (elHeroImage && service.image) {
    elHeroImage.src = service.image;
    elHeroImage.alt = service.name;
  }
  if (elHeroIcon) elHeroIcon.innerHTML = TeleindiaUI.icon(service.icon, 'w-5 h-5');
  if (elHeroCaption) elHeroCaption.textContent = service.name;

  if (elHeroKpis) {
    elHeroKpis.innerHTML = `
      <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
        <p class="font-display text-lg font-extrabold text-white">${service.capabilities.length}</p>
        <p class="text-[11px] text-slate-300">Capabilities</p>
      </div>
      <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
        <p class="font-display text-lg font-extrabold text-ti-green">${service.workflowSteps.length}</p>
        <p class="text-[11px] text-slate-300">Workflow Stages</p>
      </div>
      <div class="p-2.5 rounded-xl bg-white/5 border border-white/10">
        <p class="font-display text-lg font-extrabold text-white">${service.deliverables.length}</p>
        <p class="text-[11px] text-slate-300">Key Outputs</p>
      </div>
    `;
  }

  // Sticky Service Switcher Pills (all 7 services)
  const switcherBar = document.getElementById('svc-switcher-bar');
  if (switcherBar) {
    switcherBar.innerHTML = data.services.map(s => `
      <a href="service-detail.html?service=${s.id}" class="service-pill ${s.id === service.id ? 'active' : ''}">
        <span class="w-4 h-4 inline-flex items-center justify-center">${TeleindiaUI.icon(s.icon, 'w-3.5 h-3.5')}</span>
        <span>${s.name}</span>
      </a>
    `).join('');

    const activePill = switcherBar.querySelector('.service-pill.active');
    if (activePill) {
      requestAnimationFrame(() => {
        const targetLeft = activePill.offsetLeft - (switcherBar.clientWidth / 2) + (activePill.offsetWidth / 2);
        switcherBar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'auto' });
      });
    }
  }

  // Capabilities Grid (.sd-cap-card dark glass cards)
  const capTitle = document.getElementById('svc-cap-title');
  const capSubtitle = document.getElementById('svc-cap-subtitle');
  const capCount = document.getElementById('svc-cap-count');
  if (capTitle) capTitle.textContent = service.capabilitiesTitle || 'Our Services';
  if (capSubtitle) capSubtitle.textContent = service.capabilitiesSubtitle || '';
  if (capCount) capCount.textContent = `${service.capabilities.length} Capabilities`;

  const capIconPool = [service.icon, 'layers', 'activity', 'zap', 'shield-check', 'target', 'cpu', 'globe'];
  const capWrap = document.getElementById('svc-capabilities-grid');
  if (capWrap) {
    capWrap.innerHTML = service.capabilities.map((cap, idx) => `
      <article class="sd-cap-card ${idx % 2 === 1 ? 'sd-cap-card--green' : ''} sd-anim-card p-6 sm:p-7 flex flex-col justify-between group" data-reveal="up" data-delay="${(idx % 3) * 65}">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <span class="sd-icon-chip">
              ${TeleindiaUI.icon(capIconPool[idx % capIconPool.length], 'w-5 h-5')}
            </span>
            <span class="w-2.5 h-2.5 rounded-full ${idx % 2 === 0 ? 'bg-ti-accent' : 'bg-ti-green'} animate-signal"></span>
          </div>
          <h3 class="font-display text-lg font-bold text-white group-hover:text-ti-accent transition-colors">${cap.title}</h3>
          <p class="mt-2.5 text-sm text-ti-muted leading-relaxed">${cap.desc}</p>
        </div>
      </article>
    `).join('');
    TeleindiaUI.initScrollReveals(capWrap);
  }

  // Interactive Dark Glass Workflow Pipeline + Progress Rail & Spotlight
  const getWfIconName = (step) => {
    const s = step.toLowerCase();
    if (s.includes('survey') || s.includes('route')) return 'map-pin';
    if (s.includes('assess') || s.includes('understand') || s.includes('review')) return 'target';
    if (s.includes('engineer') || s.includes('design') || s.includes('plan') || s.includes('identif') || s.includes('analys')) return 'cpu';
    if (s.includes('source') || s.includes('receive') || s.includes('store') || s.includes('stag')) return 'package';
    if (s.includes('install') || s.includes('deploy') || s.includes('execut') || s.includes('implement')) return 'zap';
    if (s.includes('integrat') || s.includes('allocat') || s.includes('cutover') || s.includes('recommend')) return 'layers';
    if (s.includes('test') || s.includes('validat') || s.includes('monitor')) return 'activity';
    if (s.includes('deliver') || s.includes('supply')) return 'truck';
    if (s.includes('enhance')) return 'trending-up';
    if (s.includes('handover')) return 'award';
    return 'shield-check';
  };

  const wfTitle = document.getElementById('svc-workflow-title');
  const wfNote = document.getElementById('svc-workflow-note');
  const wfChain = document.getElementById('svc-wf-chain');
  const wfSteps = document.getElementById('svc-workflow-steps');
  const wfRailFill = document.getElementById('svc-wf-rail-fill');
  const wfRingArc = document.getElementById('svc-wf-ring-arc');
  const wfVisIcon = document.getElementById('svc-wf-vis-icon');
  const wfStepCounter = document.getElementById('svc-wf-step-counter');
  const wfSpotTitle = document.getElementById('svc-wf-spot-title');
  const wfSpotDesc = document.getElementById('svc-wf-spot-desc');
  const wfDots = document.getElementById('svc-wf-dots');
  const wfPrev = document.getElementById('svc-wf-prev');
  const wfNext = document.getElementById('svc-wf-next');

  if (wfTitle) wfTitle.textContent = service.workflowTitle;
  if (wfNote) wfNote.textContent = service.workflowNote;
  if (wfChain && Array.isArray(service.workflowSteps)) {
    wfChain.innerHTML = service.workflowSteps.map((step, i) => `
      <button type="button" class="sd-wf-chain-pill ${i === 0 ? 'is-active' : ''}" data-wf-pill="${i}">${step}</button>
      ${i < service.workflowSteps.length - 1 ? '<span class="text-ti-green font-bold text-xs" aria-hidden="true">&rarr;</span>' : ''}
    `).join('');
  }

  if (wfSteps) {
    const detailsMap = new Map((service.workflowDetails || []).map(d => [d.step, d.desc]));
    const totalSteps = service.workflowSteps.length;
    const RING_LEN = 490.09;

    wfSteps.innerHTML = service.workflowSteps.map((step, i) => `
      <button type="button" class="sd-wf-item sd-anim-card group ${i === 0 ? 'is-active' : ''}" data-wf-idx="${i}" data-reveal="up" data-delay="${i * 55}">
        <span class="sd-wf-node" aria-hidden="true">
          ${TeleindiaUI.icon(getWfIconName(step))}
        </span>
        <div class="min-w-0">
          <h4 class="font-display text-base font-bold text-white group-hover:text-ti-accent transition-colors">${step}</h4>
          ${detailsMap.has(step) ? `<p class="text-xs sm:text-sm text-ti-muted mt-1 leading-relaxed">${detailsMap.get(step)}</p>` : ''}
        </div>
        <span class="text-ti-accent/75 group-hover:text-ti-green transition-colors shrink-0 pt-0.5" aria-hidden="true">&rarr;</span>
      </button>
    `).join('');

    if (wfDots) {
      wfDots.innerHTML = service.workflowSteps.map((step, i) => `
        <button type="button" class="sd-wf-dot-btn ${i === 0 ? 'is-active' : ''}" data-wf-dot="${i}" aria-label="${step}"></button>
      `).join('');
    }

    let activeWfIdx = 0;
    let wfTimer = null;

    const selectWfStep = (idx) => {
      activeWfIdx = ((idx % totalSteps) + totalSteps) % totalSteps;
      const stepName = service.workflowSteps[activeWfIdx];
      if (!stepName) return;

      wfSteps.querySelectorAll('.sd-wf-item').forEach((c, cIdx) => c.classList.toggle('is-active', cIdx === activeWfIdx));
      if (wfChain) wfChain.querySelectorAll('[data-wf-pill]').forEach((p, pIdx) => p.classList.toggle('is-active', pIdx === activeWfIdx));
      if (wfDots) wfDots.querySelectorAll('[data-wf-dot]').forEach((d, dIdx) => d.classList.toggle('is-active', dIdx === activeWfIdx));

      const ratio = totalSteps > 1 ? activeWfIdx / (totalSteps - 1) : 1;
      if (wfRailFill) wfRailFill.style.height = `${(ratio * 100).toFixed(1)}%`;
      if (wfRingArc) {
        const fillFraction = totalSteps > 0 ? (activeWfIdx + 1) / totalSteps : 1;
        wfRingArc.style.strokeDashoffset = String((RING_LEN * (1 - fillFraction)).toFixed(2));
      }
      if (wfVisIcon) wfVisIcon.innerHTML = TeleindiaUI.icon(getWfIconName(stepName), 'w-8 h-8');
      if (wfStepCounter) wfStepCounter.textContent = `${String(activeWfIdx + 1).padStart(2, '0')} / ${String(totalSteps).padStart(2, '0')}`;
      if (wfSpotTitle) wfSpotTitle.textContent = stepName;
      if (wfSpotDesc) wfSpotDesc.textContent = detailsMap.get(stepName) || service.workflowNote || '';
    };

    const startWfAuto = () => {
      if (prefersReducedMotion || totalSteps < 2) return;
      if (wfTimer) clearInterval(wfTimer);
      wfTimer = setInterval(() => selectWfStep(activeWfIdx + 1), 3600);
    };

    const stopWfAuto = () => {
      if (wfTimer) {
        clearInterval(wfTimer);
        wfTimer = null;
      }
    };

    wfSteps.addEventListener('click', (e) => {
      const card = e.target.closest('[data-wf-idx]');
      if (!card) return;
      stopWfAuto();
      selectWfStep(Number(card.getAttribute('data-wf-idx')));
    });

    if (wfChain) {
      wfChain.addEventListener('click', (e) => {
        const pill = e.target.closest('[data-wf-pill]');
        if (!pill) return;
        stopWfAuto();
        selectWfStep(Number(pill.getAttribute('data-wf-pill')));
      });
    }

    if (wfDots) {
      wfDots.addEventListener('click', (e) => {
        const dot = e.target.closest('[data-wf-dot]');
        if (!dot) return;
        stopWfAuto();
        selectWfStep(Number(dot.getAttribute('data-wf-dot')));
      });
    }

    if (wfPrev) {
      wfPrev.addEventListener('click', () => {
        stopWfAuto();
        selectWfStep(activeWfIdx - 1);
      });
    }
    if (wfNext) {
      wfNext.addEventListener('click', () => {
        stopWfAuto();
        selectWfStep(activeWfIdx + 1);
      });
    }

    wfSteps.addEventListener('mouseenter', stopWfAuto);
    wfSteps.addEventListener('mouseleave', startWfAuto);

    selectWfStep(0);
    startWfAuto();
    TeleindiaUI.initScrollReveals(wfSteps);
  }

  // Context-Aware Special Showcases (Submarine / MOFN / Product Ecosystem / Supply Chain)
  const specialWrap = document.getElementById('svc-special-showcase');
  if (specialWrap) {
    if (service.cableSystems) {
      specialWrap.classList.remove('hidden');
      specialWrap.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="sd-showcase-glass sd-anim-card p-7 sm:p-10" data-reveal="up">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div class="lg:col-span-7 space-y-4">
                <h3 class="font-display text-xl sm:text-2xl font-bold text-white">Our Submarine Network Project Experience</h3>
                <p class="text-sm text-ti-muted leading-relaxed">Teleindia's existing project portfolio references deployments, upgrades and network activities associated with several international submarine cable systems. Selected project references include:</p>
                <div class="space-y-4 pt-2">
                  <div class="p-5 rounded-2xl bg-white/5 border border-white/15">
                    <h4 class="text-xs font-mono-tech font-bold text-ti-green uppercase tracking-wider mb-3">International Submarine Cable Systems</h4>
                    <div class="flex flex-wrap gap-2">
                      ${service.cableSystems.international.map(c => `<span class="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 font-mono-tech text-xs font-bold text-white">${c}</span>`).join('')}
                    </div>
                  </div>
                  <div class="p-5 rounded-2xl bg-white/5 border border-white/15">
                    <h4 class="text-xs font-mono-tech font-bold text-sky-300 uppercase tracking-wider mb-3">Other Submarine &amp; International Connectivity Projects</h4>
                    <div class="flex flex-wrap gap-2">
                      ${service.cableSystems.other.map(c => `<span class="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 font-mono-tech text-xs font-semibold text-white">${c}</span>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
              <div class="lg:col-span-5">
                <div class="ti-image-frame h-64 sm:h-80 border-white/20">
                  <img src="assets/images/submarine-network.jpg" alt="Submarine Fiber Optic Network" loading="lazy" />
                  <div class="ti-card-media-overlay"></div>
                  <span class="sd-hero-scan" aria-hidden="true"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      TeleindiaUI.initScrollReveals(specialWrap);
    } else if (service.locations) {
      specialWrap.classList.remove('hidden');
      specialWrap.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="sd-showcase-glass sd-anim-card p-7 sm:p-10" data-reveal="up">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div class="lg:col-span-7 space-y-5">
                <div>
                  <h3 class="font-display text-xl sm:text-2xl font-bold text-white">Delhi-NCR &middot; Chennai &middot; Pune</h3>
                  <p class="mt-2 text-sm text-ti-muted leading-relaxed">Our project teams have executed high-capacity MOFN deployments across these locations, supporting the evolving connectivity requirements of leading ISPs and hyperscale cloud customers.</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${service.locations.map(loc => `
                    <div class="p-4 rounded-2xl bg-white/10 border border-white/15 group">
                      <span class="sd-icon-chip w-9 h-9 rounded-lg mb-2.5">${TeleindiaUI.icon('map-pin', 'w-4 h-4')}</span>
                      <p class="font-display text-lg font-bold text-white">${loc}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="lg:col-span-5">
                <div class="ti-image-frame h-60 sm:h-72 border-white/20">
                  <img src="assets/images/mofn-datacenter.jpg" alt="MOFN High-Capacity Data Center Interconnect" loading="lazy" />
                  <div class="ti-card-media-overlay"></div>
                  <span class="sd-hero-scan" aria-hidden="true"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      TeleindiaUI.initScrollReveals(specialWrap);
    } else if (service.ecosystemShowcase) {
      const eco = service.ecosystemShowcase;
      specialWrap.classList.remove('hidden');
      specialWrap.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="sd-showcase-glass sd-anim-card p-7 sm:p-10" data-reveal="up">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div class="lg:col-span-7 space-y-4">
                <h3 class="font-display text-xl sm:text-2xl font-bold text-white">${eco.title}</h3>
                <div class="space-y-3 text-sm text-ti-muted leading-relaxed">
                  ${eco.paragraphs.map(p => `<p>${p}</p>`).join('')}
                </div>
                <p class="pt-1 font-display text-base font-bold text-ti-green">${eco.tagline}</p>
              </div>
              <div class="lg:col-span-5 space-y-4">
                <div class="p-6 rounded-2xl bg-white/10 border border-white/15 space-y-4">
                  <p class="text-xs font-mono-tech uppercase tracking-wider text-sky-200 font-bold">Technology areas we support</p>
                  <ul class="space-y-2.5">
                    ${eco.areas.map(area => `
                      <li class="flex items-start gap-2.5 text-sm text-white">
                        <span class="mt-0.5 w-5 h-5 rounded-full bg-ti-green/20 text-ti-green flex items-center justify-center shrink-0">${TeleindiaUI.icon('check', 'w-3.5 h-3.5')}</span>
                        <span>${area}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      TeleindiaUI.initScrollReveals(specialWrap);
    } else if (service.supplyShowcase) {
      const sup = service.supplyShowcase;
      specialWrap.classList.remove('hidden');
      specialWrap.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="sd-showcase-glass sd-anim-card p-7 sm:p-10" data-reveal="up">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div class="lg:col-span-7 space-y-4">
                <h3 class="font-display text-xl sm:text-2xl font-bold text-white">${sup.title}</h3>
                <div class="space-y-3 text-sm sm:text-base text-ti-muted leading-relaxed">
                  ${sup.paragraphs.map(p => `<p>${p}</p>`).join('')}
                </div>
              </div>
              <div class="lg:col-span-5">
                <div class="ti-image-frame h-60 sm:h-72 border-white/20">
                  <img src="assets/images/vis-warehousing-supply.svg" alt="${sup.title}" loading="lazy" />
                  <div class="ti-card-media-overlay"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      TeleindiaUI.initScrollReveals(specialWrap);
    }
  }

  // Deliverables & Highlights (Symmetrical Dark Glass Panels)
  const delTitle = document.getElementById('svc-deliverables-title');
  const delIntro = document.getElementById('svc-deliverables-intro');
  const delList = document.getElementById('svc-deliverables-list');
  const hlTitle = document.getElementById('svc-highlights-title');
  const hlGrid = document.getElementById('svc-highlights-grid');

  if (delTitle) delTitle.textContent = service.deliverablesTitle;
  if (delIntro) delIntro.textContent = service.deliverablesIntro;
  if (delList) {
    delList.innerHTML = service.deliverables.map((item, idx) => `
      <li class="deliverable-pill-row flex items-start gap-3 p-3.5 rounded-xl border border-white/15 bg-white/5 text-sm text-ti-muted" data-reveal="up" data-delay="${idx * 45}">
        <span class="mt-0.5 w-5 h-5 rounded-full bg-ti-highlight/20 text-ti-highlight flex items-center justify-center shrink-0">
          ${TeleindiaUI.icon('check')}
        </span>
        <span class="font-medium text-white/95">${item}</span>
      </li>
    `).join('');
    TeleindiaUI.initScrollReveals(delList);
  }

  const hlIconPool = ['shield-check', 'layers', 'zap', 'target', 'users', 'trending-up'];
  if (hlTitle) hlTitle.textContent = service.highlightsTitle;
  if (hlGrid) {
    hlGrid.innerHTML = service.highlights.map((h, i) => `
      <div class="sd-hl-card sd-anim-card p-5 rounded-2xl border border-white/15 hover:border-ti-green/50 transition-all group ${service.highlights.length % 2 === 1 && i === service.highlights.length - 1 ? 'sm:col-span-2' : ''}" data-reveal="up" data-delay="${i * 55}">
        <span class="sd-icon-chip w-9 h-9 rounded-xl mb-3">
          ${TeleindiaUI.icon(hlIconPool[i % hlIconPool.length], 'w-4 h-4')}
        </span>
        <h4 class="font-display font-bold text-white text-sm sm:text-base">${h.title}</h4>
        <p class="text-xs text-ti-muted mt-1.5 leading-relaxed">${h.desc}</p>
      </div>
    `).join('');
    TeleindiaUI.initScrollReveals(hlGrid);
  }

  // Related Projects Cards (Dark Glass Cards)
  const relWrap = document.getElementById('svc-related-projects');
  if (relWrap && data.projects) {
    const exact = data.projects.filter(p => p.relatedService === service.id);
    const others = data.projects.filter(p => p.relatedService !== service.id);
    const selected = [...exact, ...others].slice(0, 3);

    relWrap.innerHTML = selected.map((proj, idx) => `
      <a href="project-detail.html?project=${proj.id}" class="sd-project-card sd-anim-card flex flex-col justify-between group" data-reveal="up" data-delay="${idx * 70}">
        <div>
          <div class="ti-card-media h-44">
            <img src="${proj.image}" alt="${proj.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ti-green text-white text-[11px] font-semibold">${proj.category}</span>
          </div>
          <div class="p-5">
            <h3 class="font-display text-base font-bold text-white group-hover:text-ti-accent leading-snug transition-colors">${proj.title}</h3>
            <p class="text-xs text-ti-muted mt-2 line-clamp-2 leading-relaxed">${proj.summary}</p>
          </div>
        </div>
        <div class="px-5 pb-4 pt-3 border-t border-white/10 text-xs font-semibold text-ti-accent flex items-center justify-between">
          <span>View Case Study</span>
          <span>&rarr;</span>
        </div>
      </a>
    `).join('');
    TeleindiaUI.initScrollReveals(relWrap);
  }

  // Bottom CTA
  const ctaTitle = document.getElementById('svc-cta-title');
  const ctaBody = document.getElementById('svc-cta-body');
  const ctaPrimary = document.getElementById('svc-cta-primary');
  if (ctaTitle) ctaTitle.textContent = service.ctaTitle;
  if (ctaBody) ctaBody.textContent = service.ctaBody;
  if (ctaPrimary && service.ctaPrimaryLabel) ctaPrimary.textContent = service.ctaPrimaryLabel;

  // Bind interactive glass glare + 3D tilt across all rendered cards
  bindGlassTilt(document);

  const sdWaves = prefersReducedMotion ? [] : Array.from(document.querySelectorAll('.sd-page-shell .ti-aurora-wave'));
  if (sdWaves.length) {
    let rafPending = false;
    const tickParallax = () => {
      rafPending = false;
      const vh = window.innerHeight || 800;
      sdWaves.forEach((wave, i) => {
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

/* ==========================================================================
   Project Detail Page — Frosted Glass Architecture & Pointer Glare
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('projects');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const slug = TeleindiaUI.getQueryParam('project') || data.projects[0].id;
  const project = data.projects.find(p => p.id === slug) || data.projects[0];

  document.title = `${project.title} | Teleindia Projects`;

  document.getElementById('pd-breadcrumb').textContent = project.category;
  document.getElementById('pd-category').textContent = project.category;
  document.getElementById('pd-title').textContent = project.title;
  document.getElementById('pd-summary').textContent = project.summary;
  document.getElementById('pd-client').textContent = project.clientType;
  document.getElementById('pd-locations').textContent = project.locations;
  document.getElementById('pd-year').textContent = project.year;

  const heroImg = document.getElementById('pd-hero-image');
  if (heroImg && project.image) {
    heroImg.src = project.image;
    heroImg.alt = project.title;
  }

  document.getElementById('pd-tags').innerHTML = (project.cableTags || []).map(t => `
    <span class="px-3 py-1 rounded-lg bg-white/10 border border-white/15 backdrop-blur font-mono-tech text-xs font-semibold text-white">${t}</span>
  `).join('');

  document.getElementById('pd-challenge').textContent = project.challenge;
  document.getElementById('pd-solution').textContent = project.solution;

  document.getElementById('pd-outcomes').innerHTML = (project.outcomes || []).map(o => `
    <li class="flex items-start gap-3 text-sm text-ti-muted leading-relaxed">
      <span class="mt-0.5 w-5 h-5 rounded-full bg-ti-highlight/15 border border-ti-highlight/30 text-ti-highlight flex items-center justify-center shrink-0">${TeleindiaUI.icon('check')}</span>
      <span>${o}</span>
    </li>
  `).join('');

  document.getElementById('pd-deliverables').innerHTML = (project.deliverables || []).map(d => `
    <li class="flex items-start gap-3 text-sm text-ti-muted leading-relaxed">
      <span class="mt-0.5 w-5 h-5 rounded-full bg-ti-accent/15 border border-ti-accent/30 text-ti-accent flex items-center justify-center shrink-0">${TeleindiaUI.icon('check')}</span>
      <span>${d}</span>
    </li>
  `).join('');

  const relSvc = data.services.find(s => s.id === project.relatedService);
  const relSvcBox = document.getElementById('pd-related-service');
  if (relSvc && relSvcBox) {
    relSvcBox.innerHTML = `
      <div class="flex items-start gap-3.5">
        <span class="pd-icon-chip" aria-hidden="true">${TeleindiaUI.icon(relSvc.icon || 'cpu')}</span>
        <div>
          <span class="pd-step-pill">Core Capability Used</span>
          <h4 class="font-display text-lg font-bold text-white mt-0.5 leading-snug">${relSvc.name}</h4>
        </div>
      </div>
      <p class="text-sm text-ti-muted mt-3.5 leading-relaxed">${relSvc.shortDesc}</p>
      <a href="service-detail.html?service=${relSvc.id}" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ti-accent hover:text-ti-highlight transition-colors">
        <span>Explore ${relSvc.name}</span>
        ${TeleindiaUI.icon('arrow-right')}
      </a>
    `;
  }

  const otherWrap = document.getElementById('pd-other-projects');
  if (otherWrap) {
    const others = data.projects.filter(p => p.id !== project.id).slice(0, 3);
    otherWrap.innerHTML = others.map((p, i) => `
      <a href="project-detail.html?project=${p.id}" class="pd-other-card pd-anim-card flex flex-col justify-between group" data-reveal="up" data-delay="${i * 70}">
        <div>
          <div class="ti-card-media h-48">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full bg-ti-highlight text-[#041018] text-[11px] font-bold">${p.category}</span>
              <span class="px-2.5 py-0.5 rounded-md bg-black/65 backdrop-blur font-mono-tech text-[11px] text-sky-200">${p.year}</span>
            </div>
          </div>
          <div class="p-6">
            <p class="text-[11px] font-mono-tech font-semibold text-ti-accent">${p.technology || p.category} &middot; ${p.country || p.locations}</p>
            <h3 class="font-display font-bold text-lg text-white mt-2 group-hover:text-ti-accent transition-colors leading-snug">${p.title}</h3>
            <p class="text-sm text-ti-muted mt-2.5 line-clamp-2 leading-relaxed">${p.summary}</p>
          </div>
        </div>
        <div class="mx-6 mb-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-ti-accent">
          <span>${p.locations}</span>
          <span class="inline-flex items-center gap-1 group-hover:text-ti-highlight transition-colors">View Details ${TeleindiaUI.icon('arrow-right')}</span>
        </div>
      </a>
    `).join('');
    TeleindiaUI.initScrollReveals(otherWrap);
  }

  // Interactive radial pointer spotlight glare on frosted cards
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (!reduced && fine) {
    document.querySelectorAll('.pd-anim-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        card.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    });
  }
});

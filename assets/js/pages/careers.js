/* ==========================================================================
   Careers Page — Frosted Glass Openings, Pointer Glare & Inline Application
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('careers');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const filterBar = document.getElementById('careers-dept-bar');
  const searchInput = document.getElementById('careers-search-input');
  const locationFilter = document.getElementById('careers-location-filter');
  const jobsWrap = document.getElementById('careers-jobs-list');
  const jobsCountEl = document.getElementById('careers-jobs-count');

  const roleSelect = document.getElementById('car-role');
  const form = document.getElementById('careers-application-form');
  const successBox = document.getElementById('careers-form-success');
  const dropzone = document.getElementById('resume-dropzone');
  const fileInput = document.getElementById('car-resume');
  const fileLabel = document.getElementById('resume-file-label');

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function attachGlassTilt(scope = document) {
    if (prefersReduced || !finePointer) return;
    scope.querySelectorAll('.car-anim-card').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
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
        card.style.setProperty('--rx', `${(-ny * 3.2).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 3.2).toFixed(2)}deg`);
        card.classList.add('car-tilt-active');
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('car-tilt-active');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  const depts = ['All', ...new Set(data.careers.map(j => j.department))];
  let activeDept = 'All';
  let searchQuery = '';
  let activeLoc = 'All';

  if (roleSelect) {
    roleSelect.innerHTML = data.careers
      .map(j => `<option value="${j.title}">${j.title} (${j.department})</option>`)
      .join('');
  }

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = depts.map(d => `
      <button type="button" class="job-filter-btn ${d === activeDept ? 'active' : ''}" data-dept="${d}">${d}</button>
    `).join('');
  }

  function renderJobs() {
    if (!jobsWrap) return;
    const paginationEl = document.getElementById('careers-pagination');
    const q = searchQuery.trim().toLowerCase();
    const list = data.careers.filter(j => {
      const matchDept = activeDept === 'All' || j.department === activeDept;
      const matchLoc = activeLoc === 'All' || j.location.toLowerCase().includes(activeLoc.toLowerCase());
      const matchSearch = !q || j.title.toLowerCase().includes(q) || j.summary.toLowerCase().includes(q) || j.department.toLowerCase().includes(q);
      return matchDept && matchLoc && matchSearch;
    });

    if (jobsCountEl) {
      jobsCountEl.textContent = `${list.length} Open Role${list.length === 1 ? '' : 's'}`;
    }

    if (!list.length) {
      if (paginationEl) paginationEl.innerHTML = '';
      jobsWrap.innerHTML = `
        <div class="car-job-card car-anim-card p-10 text-center space-y-3">
          <p class="font-display text-lg font-bold text-white">No matching openings found</p>
          <a href="#careers-apply-section" class="btn-primary text-sm inline-flex">Apply Online</a>
        </div>
      `;
      attachGlassTilt(jobsWrap);
      return;
    }

    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: list,
      page: window._careersPage || 1,
      perPage: 3,
      containerEl: paginationEl,
      scrollTargetEl: jobsWrap,
      itemLabel: 'openings',
      onPageChange: (nextPage) => {
        window._careersPage = nextPage;
        renderJobs();
      }
    });
    window._careersPage = safePage;

    jobsWrap.innerHTML = pageItems.map((job, idx) => `
      <article class="car-job-card car-anim-card p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 group" data-reveal="up" data-delay="${idx * 60}">
        <div class="space-y-2.5 max-w-3xl">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="ti-badge ti-badge--accent">${job.department}</span>
            <span class="ti-badge ti-badge--highlight">${job.type}</span>
            <span class="ti-badge font-mono-tech">${job.experience}</span>
          </div>
          <h3 class="font-display text-xl font-bold text-white group-hover:text-ti-accent transition-colors">${job.title}</h3>
          <p class="text-sm text-ti-muted leading-relaxed">${job.summary}</p>
          <div class="pt-1 flex flex-wrap items-center gap-4 text-xs font-semibold text-ti-muted">
            <span class="inline-flex items-center gap-1.5">
              ${TeleindiaUI.icon('map-pin', 'w-3.5 h-3.5 text-ti-accent')}
              <span class="text-white">${job.location}</span>
            </span>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <button type="button" class="btn-primary text-sm apply-now-btn" data-job-title="${job.title}">
            <span>Apply Online</span>
            ${TeleindiaUI.icon('arrow-right')}
          </button>
        </div>
      </article>
    `).join('');
    TeleindiaUI.initScrollReveals(jobsWrap);
    attachGlassTilt(jobsWrap);
  }

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dept]');
      if (!btn) return;
      activeDept = btn.getAttribute('data-dept');
      window._careersPage = 1;
      renderFilters();
      renderJobs();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      window._careersPage = 1;
      renderJobs();
    });
  }

  if (locationFilter) {
    locationFilter.addEventListener('change', (e) => {
      activeLoc = e.target.value;
      window._careersPage = 1;
      renderJobs();
    });
  }

  if (jobsWrap) {
    jobsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.apply-now-btn');
      if (!btn) return;
      const roleTitle = btn.getAttribute('data-job-title');
      if (roleSelect && roleTitle) {
        roleSelect.value = roleTitle;
      }
      const applySection = document.getElementById('careers-apply-section');
      if (applySection) {
        applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const nameInput = document.getElementById('car-name');
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
      TeleindiaUI.showToast(`Selected "${roleTitle}"`);
    });
  }

  const updateSelectedFile = (file) => {
    if (!dropzone || !fileLabel) return;
    if (file) {
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      dropzone.classList.add('has-file');
      fileLabel.innerHTML = `<strong class="text-ti-highlight">${file.name}</strong> <span class="text-ti-muted">(${sizeKb} KB)</span>`;
    } else {
      dropzone.classList.remove('has-file');
      fileLabel.innerHTML = `<strong class="text-ti-accent">Click to upload CV / Resume</strong> <span class="block text-xs text-ti-muted/80 mt-0.5">PDF, DOC, DOCX</span>`;
    }
  };

  if (dropzone && fileInput) {
    dropzone.addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    });
    fileInput.addEventListener('change', () => {
      updateSelectedFile(fileInput.files && fileInput.files[0]);
    });
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('is-dragover');
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        updateSelectedFile(e.dataTransfer.files[0]);
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const candidateName = document.getElementById('car-name')?.value.trim() || 'Candidate';
      const selectedRole = roleSelect ? roleSelect.value : 'Open Role';
      const prefLoc = document.getElementById('car-location')?.value || 'Bengaluru';
      const refId = `TI-HR-${Math.floor(100000 + Math.random() * 900000)}`;

      if (successBox) {
        successBox.classList.remove('hidden');
        successBox.innerHTML = `
          <div class="flex items-start gap-3">
            <span class="mt-0.5 w-6 h-6 rounded-full bg-ti-green text-white flex items-center justify-center shrink-0">${TeleindiaUI.icon('check')}</span>
            <div>
              <p class="text-xs font-mono-tech font-bold text-ti-highlight uppercase">${refId}</p>
              <h4 class="font-display font-bold text-white mt-0.5">Thank you, ${candidateName}.</h4>
              <p class="text-sm text-ti-muted mt-1">
                Your application for <strong>${selectedRole}</strong> (${prefLoc}) has been submitted.
              </p>
            </div>
          </div>
        `;
        successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      form.reset();
      updateSelectedFile(null);
      TeleindiaUI.showToast(`Application submitted (${refId})`);
    });
  }

  renderFilters();
  renderJobs();
  attachGlassTilt(document);
});

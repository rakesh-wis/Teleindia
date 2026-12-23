/* ==========================================================================
   Events Page Specific JavaScript - Interactive Calendar + Two Event Tabs
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data || !data.eventsList) return;

  const tabInternal = document.getElementById('tab-internal-events');
  const tabExternal = document.getElementById('tab-external-events');
  const countInternalEl = document.getElementById('count-internal-events');
  const countExternalEl = document.getElementById('count-external-events');
  const searchInput = document.getElementById('events-search-input');
  const clearDateBtn = document.getElementById('events-clear-date-btn');
  const selectedDateLabel = document.getElementById('events-selected-date-label');

  const tabHeading = document.getElementById('events-active-tab-heading');
  const tabSubtitle = document.getElementById('events-active-tab-subtitle');
  const countPill = document.getElementById('events-count-pill');
  const grid = document.getElementById('events-listing-grid');
  const paginationEl = document.getElementById('events-pagination');

  // Calendar elements
  const calMonthLabel = document.getElementById('cal-month-label');
  const calDaysWrap = document.getElementById('event-calendar-days');
  const calPrevBtn = document.getElementById('cal-prev-month');
  const calNextBtn = document.getElementById('cal-next-month');
  const calTodayBtn = document.getElementById('cal-today-btn');
  const spotlightWrap = document.getElementById('calendar-spotlight-content');

  const modal = document.getElementById('event-rsvp-modal');
  const modalTitle = document.getElementById('rsvp-event-title');
  const modalInput = document.getElementById('rsvp-event-input');
  const modalClose = document.getElementById('rsvp-modal-close');
  const rsvpForm = document.getElementById('event-rsvp-form');

  const internalEvents = data.eventsList.filter(e => e.eventType === 'internal');
  const externalEvents = data.eventsList.filter(e => e.eventType === 'external');
  if (countInternalEl) countInternalEl.textContent = internalEvents.length;
  if (countExternalEl) countExternalEl.textContent = externalEvents.length;

  let activeTab = TeleindiaUI.getQueryParam('type') === 'internal' ? 'internal' : 'external';
  let searchQuery = '';
  let selectedIsoDate = '';
  let currentPage = 1;
  const PER_PAGE = 4;

  // Initialize calendar to December 2026 (where active schedule dates live)
  let calYear = 2026;
  let calMonth = 11; // 0-indexed: 11 = December

  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const eventsByDate = new Map();
  data.eventsList.forEach(ev => {
    if (!ev.isoDate) return;
    if (!eventsByDate.has(ev.isoDate)) eventsByDate.set(ev.isoDate, []);
    eventsByDate.get(ev.isoDate).push(ev);
  });

  function updateTabsUI() {
    [
      { btn: tabInternal, countEl: countInternalEl, type: 'internal' },
      { btn: tabExternal, countEl: countExternalEl, type: 'external' }
    ].forEach(({ btn, countEl, type }) => {
      if (!btn) return;
      const isActive = activeTab === type;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (countEl) {
        countEl.className = isActive
          ? 'px-2 py-0.5 rounded-full text-[11px] font-mono-tech bg-white/15 text-white'
          : 'px-2 py-0.5 rounded-full text-[11px] font-mono-tech bg-white/5 text-ti-muted border border-white/10';
      }
    });

    if (tabHeading) {
      tabHeading.textContent = activeTab === 'internal' ? 'Internal Events' : 'External Events';
    }
    if (tabSubtitle) {
      tabSubtitle.textContent = activeTab === 'internal'
        ? 'Employee engineering forums, HSE & safety workshops, NOC townhalls and CSR initiatives.'
        : 'Industry summits, optical showcases, customer sustainability briefings and partner forums.';
    }
  }

  function renderSpotlight(targetEvent) {
    if (!spotlightWrap) return;
    const listForTab = activeTab === 'internal' ? internalEvents : externalEvents;
    const ev = targetEvent || listForTab[0] || data.eventsList[0];
    if (!ev) return;

    const isInt = ev.eventType === 'internal';
    spotlightWrap.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="px-3 py-1 rounded-full ${isInt ? 'bg-ti-green text-white' : 'bg-ti-blue text-white'} text-[11px] font-mono-tech font-bold">
          ${selectedIsoDate ? 'Selected Date Event' : `Next ${ev.typeLabel}`}
        </span>
        <span class="text-xs font-mono-tech text-sky-200 font-semibold">${ev.date}</span>
      </div>
      <h3 class="font-display text-lg font-bold leading-snug text-white">${ev.title}</h3>
      <p class="text-xs text-slate-200 leading-relaxed">${ev.summary}</p>
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 pt-1">
        <span>${ev.time}</span>
        <span>&bull;</span>
        <span>${ev.location}</span>
      </div>
      <div class="pt-2 flex flex-wrap gap-2.5">
        <a href="event-detail.html?event=${ev.id}" class="btn-green text-xs py-2 px-4">View Event Details &rarr;</a>
        <button type="button" class="btn-outline-light text-xs py-2 px-4 rsvp-trigger" data-evt-title="${ev.title}">RSVP / Briefing</button>
      </div>
    `;
  }

  function renderCalendar() {
    if (!calDaysWrap) return;
    if (calMonthLabel) calMonthLabel.textContent = `${MONTH_NAMES[calMonth]} ${calYear}`;

    const firstDayIdx = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const todayIso = '2026-12-08';

    let html = '';
    for (let i = 0; i < firstDayIdx; i += 1) {
      html += `<div class="cal-day-cell is-empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const mm = String(calMonth + 1).padStart(2, '0');
      const dd = String(day).padStart(2, '0');
      const iso = `${calYear}-${mm}-${dd}`;
      const dayEvents = eventsByDate.get(iso) || [];
      const matchingActive = dayEvents.find(e => e.eventType === activeTab);
      const anyEvent = matchingActive || dayEvents[0];

      const classes = ['cal-day-cell'];
      if (iso === todayIso) classes.push('is-today');
      if (anyEvent) {
        classes.push('has-event');
        classes.push(anyEvent.eventType === 'internal' ? 'has-event-internal' : 'has-event-external');
        if (!matchingActive) classes.push('is-dimmed-event');
      }
      if (selectedIsoDate === iso) classes.push('is-selected');

      const titleAttr = anyEvent ? `title="${anyEvent.typeLabel}: ${anyEvent.title}"` : '';
      const dotColor = anyEvent
        ? (selectedIsoDate === iso ? 'bg-white' : (anyEvent.eventType === 'internal' ? 'bg-ti-green' : 'bg-ti-blue'))
        : '';

      html += `
        <button type="button"
                class="${classes.join(' ')}"
                ${anyEvent ? `data-cal-iso="${iso}" data-cal-type="${anyEvent.eventType}"` : 'disabled'}
                ${titleAttr}
                aria-label="${anyEvent ? `${iso}: ${anyEvent.title}` : iso}">
          <span>${day}</span>
          ${anyEvent ? `<span class="cal-event-dot ${dotColor}"></span>` : ''}
        </button>
      `;
    }

    calDaysWrap.innerHTML = html;
  }

  function renderEvents() {
    if (!grid) return;
    const q = searchQuery.trim().toLowerCase();

    const list = data.eventsList.filter(ev => {
      const matchTab = ev.eventType === activeTab;
      const matchDate = !selectedIsoDate || ev.isoDate === selectedIsoDate;
      const matchQ = !q || ev.title.toLowerCase().includes(q) || ev.summary.toLowerCase().includes(q) || ev.location.toLowerCase().includes(q) || ev.category.toLowerCase().includes(q);
      return matchTab && matchDate && matchQ;
    });

    if (clearDateBtn && selectedDateLabel) {
      clearDateBtn.classList.toggle('hidden', !selectedIsoDate);
      selectedDateLabel.textContent = selectedIsoDate;
    }

    if (countPill) {
      countPill.textContent = `${list.length} ${list.length === 1 ? 'Event' : 'Events'}`;
    }

    if (!list.length) {
      if (paginationEl) paginationEl.innerHTML = '';
      grid.innerHTML = `
        <div class="col-span-full glass-card p-10 text-center space-y-3">
          <p class="font-display text-lg font-bold text-white">No matching ${activeTab} events found</p>
          <p class="text-sm text-ti-muted">Clear your date or search filter to view all scheduled ${activeTab} events.</p>
        </div>
      `;
      renderSpotlight(null);
      return;
    }

    renderSpotlight(selectedIsoDate ? list[0] : list[0]);

    const { pageItems, safePage } = TeleindiaUI.paginate({
      items: list,
      page: currentPage,
      perPage: PER_PAGE,
      containerEl: paginationEl,
      scrollTargetEl: grid,
      itemLabel: 'events',
      onPageChange: (nextPage) => {
        currentPage = nextPage;
        renderEvents();
      }
    });
    currentPage = safePage;

    grid.innerHTML = pageItems.map((ev, idx) => {
      const isInt = ev.eventType === 'internal';
      return `
      <article class="ti-card-rich border-t-4 ${isInt ? 'border-t-ti-green' : 'border-t-ti-blue'} flex flex-col justify-between group" data-reveal="up" data-delay="${(idx % 2) * 70}">
        <div>
          <a href="event-detail.html?event=${ev.id}" class="ti-card-media h-48 block">
            <img src="${ev.image}" alt="${ev.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full ${isInt ? 'bg-ti-green' : 'bg-ti-blue'} text-white text-xs font-semibold shadow-sm">${ev.typeLabel}</span>
              <span class="px-2.5 py-1 rounded-md bg-ti-navy/85 backdrop-blur font-mono-tech text-xs text-sky-200">${ev.date}</span>
            </div>
            <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span class="inline-flex items-center gap-1.5 font-medium truncate">
                ${TeleindiaUI.icon('map-pin', 'w-3.5 h-3.5 text-ti-green shrink-0')}
                <span class="truncate">${ev.location}</span>
              </span>
              <span class="font-mono-tech text-[10px] text-sky-200 font-bold uppercase shrink-0">${ev.badge}</span>
            </div>
          </a>

          <div class="p-6">
            <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech text-ti-muted mb-2">
              <span class="font-bold text-ti-accent">${ev.category}</span>
              <span>${ev.time}</span>
            </div>
            <a href="event-detail.html?event=${ev.id}">
              <h3 class="font-display text-lg font-bold text-white group-hover:text-ti-accent transition-colors leading-snug">${ev.title}</h3>
            </a>
            <p class="mt-2.5 text-sm text-ti-muted leading-relaxed">${ev.summary}</p>
            <ul class="mt-4 pt-3.5 border-t border-white/10 space-y-1.5">
              ${ev.highlights.slice(0, 2).map(h => `
                <li class="flex items-start gap-2 text-xs text-ti-muted">
                  <span class="text-ti-highlight mt-0.5 shrink-0">${TeleindiaUI.icon('check')}</span>
                  <span>${h}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <div class="mx-6 mb-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
          <button type="button" class="text-xs font-semibold text-ti-muted hover:text-ti-accent transition-colors rsvp-trigger" data-evt-title="${ev.title}">
            Quick RSVP
          </button>
          <a href="event-detail.html?event=${ev.id}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-ti-accent hover:text-ti-highlight transition-colors">
            <span>View Details</span>
            ${TeleindiaUI.icon('arrow-right')}
          </a>
        </div>
      </article>
    `;
    }).join('');
    TeleindiaUI.initScrollReveals(grid);
  }

  const switchTab = (nextType) => {
    activeTab = nextType;
    selectedIsoDate = '';
    currentPage = 1;
    updateTabsUI();
    renderCalendar();
    renderEvents();
  };

  if (tabInternal) tabInternal.addEventListener('click', () => switchTab('internal'));
  if (tabExternal) tabExternal.addEventListener('click', () => switchTab('external'));

  if (calPrevBtn) {
    calPrevBtn.addEventListener('click', () => {
      calMonth -= 1;
      if (calMonth < 0) { calMonth = 11; calYear -= 1; }
      renderCalendar();
    });
  }

  if (calNextBtn) {
    calNextBtn.addEventListener('click', () => {
      calMonth += 1;
      if (calMonth > 11) { calMonth = 0; calYear += 1; }
      renderCalendar();
    });
  }

  if (calTodayBtn) {
    calTodayBtn.addEventListener('click', () => {
      calYear = 2026;
      calMonth = 11;
      selectedIsoDate = '';
      currentPage = 1;
      renderCalendar();
      renderEvents();
    });
  }

  if (calDaysWrap) {
    calDaysWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cal-iso]');
      if (!btn) return;
      const iso = btn.getAttribute('data-cal-iso');
      const evtType = btn.getAttribute('data-cal-type');
      if (evtType && evtType !== activeTab) {
        activeTab = evtType;
        updateTabsUI();
      }
      selectedIsoDate = selectedIsoDate === iso ? '' : iso;
      currentPage = 1;
      renderCalendar();
      renderEvents();
    });
  }

  if (clearDateBtn) {
    clearDateBtn.addEventListener('click', () => {
      selectedIsoDate = '';
      currentPage = 1;
      renderCalendar();
      renderEvents();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      currentPage = 1;
      renderEvents();
    });
  }

  const toggleModal = (open, evtTitle) => {
    if (!modal) return;
    modal.classList.toggle('is-open', open);
    if (open && evtTitle) {
      if (modalTitle) modalTitle.textContent = evtTitle;
      if (modalInput) modalInput.value = evtTitle;
    }
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.rsvp-trigger');
    if (btn) {
      toggleModal(true, btn.getAttribute('data-evt-title'));
    }
  });

  if (modalClose) modalClose.addEventListener('click', () => toggleModal(false));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) toggleModal(false);
    });
  }

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const evtName = modalInput ? modalInput.value : 'Teleindia Event';
      toggleModal(false);
      rsvpForm.reset();
      TeleindiaUI.showToast(`Briefing request confirmed for: ${evtName}`);
    });
  }

  updateTabsUI();
  renderCalendar();
  renderEvents();
});

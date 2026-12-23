/* ==========================================================================
   Event Detail Page Specific JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('insights');

  const data = window.TELEINDIA_DATA;
  if (!data || !data.eventsList) return;

  const slug = TeleindiaUI.getQueryParam('event') || data.eventsList[0].id;
  const ev = data.eventsList.find(e => e.id === slug) || data.eventsList[0];

  document.title = `${ev.title} | Teleindia Events`;

  const isInt = ev.eventType === 'internal';
  const elBreadcrumb = document.getElementById('ed-breadcrumb');
  const elTypeBadge = document.getElementById('ed-type-badge');
  const elCat = document.getElementById('ed-category');
  const elBadge = document.getElementById('ed-badge');
  const elTitle = document.getElementById('ed-title');
  const elSummary = document.getElementById('ed-summary');
  const elDate = document.getElementById('ed-date');
  const elTime = document.getElementById('ed-time');
  const elLocation = document.getElementById('ed-location');
  const elAudience = document.getElementById('ed-audience');
  const elImg = document.getElementById('ed-cover-image');
  const elCalMonth = document.getElementById('ed-cal-month');
  const elCalDay = document.getElementById('ed-cal-day');
  const elBackLink = document.getElementById('ed-back-events-link');

  if (elBreadcrumb) elBreadcrumb.textContent = ev.typeLabel || ev.category;
  if (elTypeBadge) {
    elTypeBadge.textContent = ev.typeLabel || (isInt ? 'Internal Event' : 'External Event');
    elTypeBadge.className = `ti-badge ${isInt ? 'ti-badge--highlight' : 'ti-badge--accent'}`;
  }
  if (elCat) elCat.textContent = ev.category;
  if (elBadge) elBadge.textContent = ev.badge;
  if (elTitle) elTitle.textContent = ev.title;
  if (elSummary) elSummary.textContent = ev.summary;
  if (elDate) elDate.textContent = ev.date;
  if (elTime) elTime.textContent = ev.time || 'Scheduled Session';
  if (elLocation) elLocation.textContent = ev.location;
  if (elAudience) elAudience.textContent = ev.audience || 'Teleindia Stakeholders & Partners';
  if (elImg && ev.image) {
    elImg.src = ev.image;
    elImg.alt = ev.title;
  }
  if (elBackLink) {
    elBackLink.href = `events.html?type=${ev.eventType || 'external'}`;
  }

  if (ev.isoDate && elCalMonth && elCalDay) {
    const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const parts = ev.isoDate.split('-');
    if (parts.length === 3) {
      elCalMonth.textContent = MONTHS[Number(parts[1]) - 1] || 'EVT';
      elCalDay.textContent = parts[2];
    }
  }

  const overviewWrap = document.getElementById('ed-overview');
  if (overviewWrap) {
    const paragraphs = Array.isArray(ev.overview) && ev.overview.length ? ev.overview : [ev.summary];
    overviewWrap.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
  }

  const agendaWrap = document.getElementById('ed-agenda');
  if (agendaWrap) {
    const agenda = Array.isArray(ev.agenda) ? ev.agenda : [];
    agendaWrap.innerHTML = agenda.map((item, idx) => `
      <div class="agenda-row p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-start gap-4">
          <span class="ti-badge ti-badge--accent font-mono-tech shrink-0">${item.time}</span>
          <div>
            <h3 class="font-display text-base font-bold text-white">${item.topic}</h3>
            <p class="text-xs text-ti-muted mt-0.5">${item.speaker}</p>
          </div>
        </div>
        <span class="font-mono-tech text-[11px] font-bold text-ti-highlight shrink-0">Session 0${idx + 1}</span>
      </div>
    `).join('');
  }

  const hlWrap = document.getElementById('ed-highlights');
  if (hlWrap) {
    hlWrap.innerHTML = (ev.highlights || []).map(h => `
      <li class="flex items-start gap-2.5 text-sm text-ti-muted">
        <span class="highlight-check">${TeleindiaUI.icon('check')}</span>
        <span>${h}</span>
      </li>
    `).join('');
  }

  const spkWrap = document.getElementById('ed-speakers');
  if (spkWrap) {
    const speakers = Array.isArray(ev.speakers) ? ev.speakers : [];
    spkWrap.innerHTML = speakers.map((sp, i) => `
      <div class="speaker-card p-4 rounded-2xl flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl ${i % 2 === 0 ? 'bg-gradient-to-br from-ti-accent to-ti-accent2' : 'bg-gradient-to-br from-ti-highlight to-ti-green-dark'} text-[#041018] font-display font-bold text-sm flex items-center justify-center shrink-0">
          ${sp.name.split(' ').slice(0, 2).map(w => w[0]).join('')}
        </div>
        <div>
          <p class="font-display text-sm font-bold text-white">${sp.name}</p>
          <p class="text-xs text-ti-muted">${sp.role}</p>
        </div>
      </div>
    `).join('');
  }

  // .ics Calendar File Download
  const icsBtn = document.getElementById('ed-ics-btn');
  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      const compactDate = (ev.isoDate || '2026-12-12').replace(/-/g, '');
      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Teleindia Networks//Events Calendar//EN',
        'BEGIN:VEVENT',
        `UID:${ev.id}@teleindia.com`,
        `DTSTAMP:${compactDate}T090000Z`,
        `DTSTART;VALUE=DATE:${compactDate}`,
        `SUMMARY:${ev.title}`,
        `LOCATION:${ev.location}`,
        `DESCRIPTION:${ev.summary}`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${ev.id}.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      TeleindiaUI.showToast('Calendar invite (.ics) downloaded');
    });
  }

  const copyBtn = document.getElementById('ed-copy-link');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      TeleindiaUI.showToast('Event link copied to clipboard');
    });
  }

  // Related Events Cards (matching list page card styling)
  const relatedWrap = document.getElementById('ed-related');
  if (relatedWrap) {
    const sameType = data.eventsList.filter(e => e.id !== ev.id && e.eventType === ev.eventType);
    const otherType = data.eventsList.filter(e => e.id !== ev.id && e.eventType !== ev.eventType);
    const selected = [...sameType, ...otherType].slice(0, 3);

    relatedWrap.innerHTML = selected.map((item, idx) => {
      const itemIsInt = item.eventType === 'internal';
      return `
      <article class="ti-card-rich border-t-4 ${itemIsInt ? 'border-t-ti-green' : 'border-t-ti-blue'} flex flex-col justify-between group" data-reveal="up" data-delay="${idx * 70}">
        <div>
          <a href="event-detail.html?event=${item.id}" class="ti-card-media h-48 block">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="ti-card-media-overlay"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full ${itemIsInt ? 'bg-ti-green' : 'bg-ti-blue'} text-white text-xs font-semibold shadow-sm">${item.typeLabel}</span>
              <span class="px-2.5 py-1 rounded-md bg-ti-navy/85 backdrop-blur font-mono-tech text-xs text-sky-200">${item.date}</span>
            </div>
            <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span class="inline-flex items-center gap-1.5 font-medium truncate">
                ${TeleindiaUI.icon('map-pin', 'w-3.5 h-3.5 text-ti-green shrink-0')}
                <span class="truncate">${item.location}</span>
              </span>
            </div>
          </a>
          <div class="p-6">
            <span class="text-[11px] font-mono-tech font-bold text-ti-blue">${item.category} &middot; ${item.time}</span>
            <a href="event-detail.html?event=${item.id}">
              <h3 class="font-display text-lg font-bold text-slate-900 mt-1.5 group-hover:text-ti-blue transition-colors leading-snug">${item.title}</h3>
            </a>
            <p class="text-sm text-slate-600 mt-2 line-clamp-2">${item.summary}</p>
          </div>
        </div>
        <div class="mx-6 mb-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-ti-blue">
          <span>${item.badge}</span>
          <a href="event-detail.html?event=${item.id}" class="inline-flex items-center gap-1 hover:text-ti-green-dark">
            <span>View Details</span>
            ${TeleindiaUI.icon('arrow-right')}
          </a>
        </div>
      </article>
    `;
    }).join('');
    TeleindiaUI.initScrollReveals(relatedWrap);
  }
});
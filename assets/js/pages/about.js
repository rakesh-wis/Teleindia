/* ==========================================================================
   About Us Page Specific JavaScript - Modern Corporate Rendering
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('about');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  /**
   * Initialize a responsive 3/2/1-column horizontal card slider with dots, counter, touch, and autoplay.
   */
  const initCardSlider = ({
    viewportId,
    trackId,
    dotsId,
    counterId,
    prevId,
    nextId,
    itemCount,
    itemSelector,
    dotLabels,
    autoplayMs = 6500
  }) => {
    const viewport = document.getElementById(viewportId);
    const track = document.getElementById(trackId);
    const dotsWrap = document.getElementById(dotsId);
    const counterEl = document.getElementById(counterId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);

    if (!viewport || !track || !itemCount) return;

    const getVisibleCount = () => {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    };

    let currentIndex = 0;
    let activeFocusIdx = 0;
    let autoplayTimer = null;

    if (dotsWrap && Array.isArray(dotLabels)) {
      dotsWrap.innerHTML = dotLabels.map((label, idx) => `
        <button type="button" class="leadership-dot-btn ${idx === 0 ? 'is-active' : ''}" data-slide-dot="${idx}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}">
          <span>${label}</span>
        </button>
      `).join('');
    }

    const updateSlider = (targetIdx, focusedIdx) => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, itemCount - visible);
      if (targetIdx > maxIndex) currentIndex = 0;
      else if (targetIdx < 0) currentIndex = maxIndex;
      else currentIndex = targetIdx;

      activeFocusIdx = typeof focusedIdx === 'number' ? focusedIdx : currentIndex;

      const items = track.querySelectorAll(itemSelector);
      const firstItem = items[0];
      if (firstItem) {
        // Prefer live offset between slides (includes gap) over parsed CSS gap values
        const stepWidth = items[1]
          ? items[1].offsetLeft - items[0].offsetLeft
          : firstItem.getBoundingClientRect().width;
        track.style.transform = `translate3d(-${currentIndex * stepWidth}px, 0, 0)`;
      }

      if (counterEl) {
        const endNum = Math.min(itemCount, currentIndex + visible);
        const startStr = String(currentIndex + 1).padStart(2, '0');
        const endStr = String(endNum).padStart(2, '0');
        const totalStr = String(itemCount).padStart(2, '0');
        counterEl.textContent = visible === 1 ? `${startStr} / ${totalStr}` : `${startStr} – ${endStr} / ${totalStr}`;
      }

      if (dotsWrap) {
        dotsWrap.querySelectorAll('.leadership-dot-btn').forEach((btn, idx) => {
          const isInWindow = idx >= currentIndex && idx < currentIndex + visible;
          const isPrimary = idx === activeFocusIdx;
          btn.classList.toggle('is-active', isPrimary);
          btn.classList.toggle('is-in-view', isInWindow && !isPrimary);
          btn.setAttribute('aria-selected', isPrimary ? 'true' : 'false');
        });
      }
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      autoplayTimer = setInterval(() => {
        updateSlider(currentIndex + 1);
      }, autoplayMs);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        updateSlider(currentIndex - 1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        updateSlider(currentIndex + 1);
        startAutoplay();
      });
    }

    if (dotsWrap) {
      dotsWrap.querySelectorAll('.leadership-dot-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-slide-dot')) || 0;
          const maxIndex = Math.max(0, itemCount - getVisibleCount());
          updateSlider(Math.min(idx, maxIndex), idx);
          startAutoplay();
        });
      });
    }

    let touchStartX = 0;
    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      stopAutoplay();
    }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        updateSlider(diff > 0 ? currentIndex + 1 : currentIndex - 1);
      }
      startAutoplay();
    }, { passive: true });

    viewport.addEventListener('mouseenter', stopAutoplay);
    viewport.addEventListener('mouseleave', startAutoplay);
    window.addEventListener('resize', () => updateSlider(currentIndex));

    updateSlider(0);
    startAutoplay();
  };

  // Render Meet Our Leadership Interactive Slider
  const leadershipTrack = document.getElementById('about-leadership-track');
  if (leadershipTrack && Array.isArray(data.leadership) && data.leadership.length) {
    const leaders = data.leadership;

    leadershipTrack.innerHTML = leaders.map((leader, idx) => `
      <div class="leadership-slide-item" role="group" aria-roledescription="slide" aria-label="${idx + 1} of ${leaders.length}: ${leader.name}">
        <article class="leadership-card ab-glass-card">
          <div>
            <div class="leadership-photo-wrap">
              <img src="${leader.image}" alt="${leader.name} — ${leader.designation}" style="object-position: 50% 15%;" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#061830]/45 via-transparent to-transparent"></div>
            </div>
            <div class="p-6 pb-4">
              <h3 class="font-display text-lg font-bold text-white leading-snug">${leader.name}</h3>
              <p class="text-sm font-semibold text-ti-accent mt-0.5">${leader.designation}</p>
              ${leader.focus ? `<p class="mt-3 text-xs font-semibold text-sky-200">${leader.focus}</p>` : ''}
              <p class="mt-3 text-sm text-ti-muted leading-relaxed">${leader.background}</p>
            </div>
          </div>
          ${leader.message ? `
          <div class="px-6 pb-6 pt-1">
            <blockquote class="p-4 rounded-xl bg-white/5 border border-white/10 border-l-4 border-l-ti-accent text-xs sm:text-sm italic text-ti-muted leading-relaxed">
              &ldquo;${leader.message}&rdquo;
            </blockquote>
          </div>` : ''}
        </article>
      </div>
    `).join('');

    initCardSlider({
      viewportId: 'about-leadership-slider',
      trackId: 'about-leadership-track',
      dotsId: 'leadership-slider-dots',
      counterId: 'leadership-slide-counter',
      prevId: 'leadership-prev-btn',
      nextId: 'leadership-next-btn',
      itemCount: leaders.length,
      itemSelector: '.leadership-slide-item',
      dotLabels: leaders.map(l => l.focusArea),
      autoplayMs: 6500
    });
  }

  // Journey sine-wave hexagon roadmap — shared engine with homepage
  const ROADMAP_STEPS = (data.journeyRoadmap && data.journeyRoadmap.length
    ? data.journeyRoadmap
    : []
  ).map((item, idx) => ({
    ...item,
    color: item.color || (idx % 2 === 0 ? 'blue' : 'green')
  }));

  TeleindiaUI.initJourneyRoadmap({
    steps: ROADMAP_STEPS,
    sectionId: 'journey',
    pinId: 'about-journey-pin',
    viewportId: 'about-journey-viewport',
    trackId: 'about-journey-track',
    svgId: 'ab-hj-zigzag',
    echoId: 'ab-hj-zigzag-echo',
    baseId: 'ab-hj-zigzag-base',
    flowId: 'ab-hj-zigzag-flow',
    tipId: 'ab-hj-zigzag-tip',
    stepLabelId: 'ab-hj-step-label',
    yearLabelId: 'ab-hj-year-label'
  });

  // Render ISO Certifications Interactive Slider
  const isoTrack = document.getElementById('about-iso-track');
  if (isoTrack && Array.isArray(data.certifications) && data.certifications.length) {
    const certs = data.certifications;

    isoTrack.innerHTML = certs.map((cert, idx) => `
      <div class="ti-carousel-item" role="group" aria-roledescription="slide" aria-label="${idx + 1} of ${certs.length}: ${cert.code}">
        <article class="iso-slider-card">
          <span class="iso-slider-card__group">${cert.group}</span>
          <div>
            <h4 class="iso-slider-card__code">${cert.code}</h4>
            <p class="ab-text mt-2">${cert.name}</p>
          </div>
        </article>
      </div>
    `).join('');

    initCardSlider({
      viewportId: 'about-iso-slider',
      trackId: 'about-iso-track',
      dotsId: 'iso-slider-dots',
      counterId: 'iso-slide-counter',
      prevId: 'iso-prev-btn',
      nextId: 'iso-next-btn',
      itemCount: certs.length,
      itemSelector: '.ti-carousel-item',
      dotLabels: certs.map(c => c.code),
      autoplayMs: 5500
    });
  }

  // Render Sustainability & Recognitions with Visual Scorecard SVG Gauges
  const recWrap = document.getElementById('about-recognitions-grid');
  const recMeta = [
    {
      img: 'assets/images/vis-global-hubs.svg',
      svg: `<svg class="ab-rec-gauge" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="40" stroke="rgba(186,214,250,0.22)" stroke-width="6"/>
        <circle cx="50" cy="50" r="40" stroke="#44B649" stroke-width="6" stroke-dasharray="200 60" stroke-linecap="round" transform="rotate(-90 50 50)"/>
        <path d="M50 32c-10 6-15 16-12 27 8-2 15-7 19-15 3 8-2 18-10 23 12 1 22-8 23-20 1-11-8-18-20-15z" fill="rgba(68,182,73,0.28)" stroke="#7EE288" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`
    },
    {
      img: 'assets/images/telecom-tower-field.jpg',
      svg: `<svg class="ab-rec-gauge" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <path d="M50 14l28 11v23c0 19-12 33-28 39-16-6-28-20-28-39V25l28-11z" fill="rgba(78,168,255,0.14)" stroke="#4EA8FF" stroke-width="3" stroke-linejoin="round"/>
        <path d="M36 56l14 9 14-9M36 44l14 9 14-9M36 33l14 9 14-9" stroke="#7EE288" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    {
      img: 'assets/images/vis-consulting-audit.svg',
      svg: `<svg class="ab-rec-gauge" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="40" stroke="rgba(186,214,250,0.2)" stroke-width="7"/>
        <circle cx="50" cy="50" r="40" stroke="url(#recScoreGrad)" stroke-width="7" stroke-dasharray="251.3" stroke-dashoffset="12.6" stroke-linecap="round" transform="rotate(-90 50 50)"/>
        <defs>
          <linearGradient id="recScoreGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4EA8FF"/>
            <stop offset="100%" stop-color="#44B649"/>
          </linearGradient>
        </defs>
        <text x="50" y="56" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800">95</text>
      </svg>`
    }
  ];
  if (recWrap) {
    recWrap.innerHTML = data.recognitions.map((rec, idx) => {
      const meta = recMeta[idx] || recMeta[0];
      return `
        <article class="ab-glass-card ab-rec-card" data-reveal="up" data-delay="${idx * 70}">
          <div class="ab-rec-svg-stage">
            <img class="ab-rec-svg-stage__bg" src="${meta.img}" alt="" loading="lazy" />
            ${meta.svg}
          </div>
          <div class="ab-rec-body">
            <h4 class="ab-card-title">${rec.title}</h4>
            <p class="ab-text">${rec.desc}</p>
          </div>
        </article>
      `;
    }).join('');
    TeleindiaUI.initScrollReveals(recWrap);
  }

  // Render Global Locations — region, badge, city only
  const locWrap = document.getElementById('about-locations-grid');
  if (locWrap) {
    locWrap.innerHTML = data.company.offices.map((off, idx) => `
      <article class="ab-glass-card ab-loc-card" data-reveal="up" data-delay="${idx * 80}">
        <div class="ab-loc-media">
          <img src="${off.image}" alt="${off.city}" loading="lazy" />
        </div>
        <div class="ab-loc-body">
          <p class="ab-loc-meta">${off.region}: ${off.badge}</p>
          <h3 class="ab-card-title mt-2">${off.city}</h3>
        </div>
      </article>
    `).join('');
    TeleindiaUI.initScrollReveals(locWrap);
  }

  // Scrollspy for sticky About subnav + smooth horizontal pill centering
  const subnavBar = document.querySelector('.about-subnav > div');
  const subLinks = document.querySelectorAll('.about-subnav-link');
  const sections = Array.from(subLinks).map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

  if (sections.length) {
    let lastActiveId = '';
    const updateActive = () => {
      const y = window.scrollY + 180;
      let currentId = sections[0].id;
      sections.forEach(sec => {
        if (sec.offsetTop <= y) currentId = sec.id;
      });
      subLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isActive);
        if (isActive && currentId !== lastActiveId && subnavBar) {
          lastActiveId = currentId;
          const targetLeft = link.offsetLeft - (subnavBar.clientWidth / 2) + (link.offsetWidth / 2);
          subnavBar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      });
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  // ========================================================================
  // Modern & Advanced Page Animations (3D Tilt, Stagger Cascade, SVG Motion, Scroll Laser)
  // ========================================================================
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  // 1. Stagger individual cards inside grids that had group-level data-reveal
  document.querySelectorAll('.grid[data-reveal]').forEach((grid) => {
    const children = Array.from(grid.children);
    if (!children.length) return;
    grid.removeAttribute('data-reveal');
    grid.classList.add('is-visible');
    children.forEach((child, idx) => {
      if (!child.hasAttribute('data-reveal')) {
        child.setAttribute('data-reveal', 'up');
        child.setAttribute('data-delay', String((idx % 4) * 70));
      }
    });
  });
  TeleindiaUI.initScrollReveals(document);

  // 2. Glass Spotlight Glare + smooth 3D perspective card tilt on fine pointer devices
  const animCards = document.querySelectorAll(
    '.ab-glass-card, .ab-fx-card, .ab-bento, .ab-panel, .ab-value, .ab-loc-card, .ab-rec-card, .iso-slider-card, .leadership-card, .ab-media-frame, .ab-why-row, .ab-gov-quad, .ab-hse-step, .ab-culture-slat, .ab-csr-tile'
  );
  animCards.forEach((card) => {
    card.classList.add('about-anim-card');
    if (prefersReduced || !finePointer) return;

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
      card.classList.add('about-tilt-active');
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('about-tilt-active');
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });

  // 3. Subtle scroll-driven ambient orb depth motion
  const ambientOrbs = prefersReduced ? [] : Array.from(document.querySelectorAll('.ab-ambient__orb'));
  let scrollRafPending = false;

  const updateScrollEffects = () => {
    scrollRafPending = false;
    const vh = window.innerHeight || 800;

    ambientOrbs.forEach((orb, idx) => {
      const host = orb.closest('section');
      if (!host) return;
      const rect = host.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const offset = ((rect.top / vh) - 0.5) * (idx % 2 === 0 ? 28 : -24);
      orb.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  };

  if (ambientOrbs.length) {
    window.addEventListener('scroll', () => {
      if (!scrollRafPending) {
        scrollRafPending = true;
        requestAnimationFrame(updateScrollEffects);
      }
    }, { passive: true });
    updateScrollEffects();
  }
});

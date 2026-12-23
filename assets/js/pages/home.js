/* ==========================================================================
   Homepage — Video hero, services, journey stack, values, industries, insights
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('home');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  // --------------------------------------------------------------------------
  // Step 1 — Hero video + auto text slider
  // --------------------------------------------------------------------------
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('[data-hero-dot]');
  const INTERVAL = 5500;
  let current = 0;
  let timer = null;
  let paused = false;

  const goTo = (idx) => {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === current);
      const bar = d.querySelector('.hero-dot-progress');
      if (bar) {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      }
    });
  };

  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!paused) goTo(current + 1);
    }, INTERVAL);
  };

  document.getElementById('hero-prev')?.addEventListener('click', () => {
    goTo(current - 1);
    start();
  });
  document.getElementById('hero-next')?.addEventListener('click', () => {
    goTo(current + 1);
    start();
  });
  dots.forEach((d) => {
    d.addEventListener('click', () => {
      goTo(Number(d.getAttribute('data-hero-dot')));
      start();
    });
  });

  const hero = document.getElementById('home-hero');
  if (hero) {
    hero.addEventListener('mouseenter', () => { paused = true; });
    hero.addEventListener('mouseleave', () => { paused = false; });
  }
  goTo(0);
  start();

  // Continuous smooth autoplay for Hero video — never pause or reset on scroll
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroVideo = document.getElementById('hero-video');

  if (heroVideo) {
    if (reducedMotion) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    } else {
      heroVideo.muted = true;
      heroVideo.defaultMuted = true;
      heroVideo.loop = true;
      heroVideo.playsInline = true;

      const ensurePlay = () => {
        heroVideo.classList.add('is-ready');
        if (heroVideo.paused) {
          const p = heroVideo.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      };

      if (heroVideo.readyState >= 2) ensurePlay();
      heroVideo.addEventListener('canplay', ensurePlay, { once: true });
      heroVideo.addEventListener('ended', () => {
        heroVideo.currentTime = 0;
        ensurePlay();
      });

      const unlockOnce = () => {
        ensurePlay();
        window.removeEventListener('pointerdown', unlockOnce);
        window.removeEventListener('touchstart', unlockOnce);
      };
      window.addEventListener('pointerdown', unlockOnce, { passive: true });
      window.addEventListener('touchstart', unlockOnce, { passive: true });

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) ensurePlay();
      });

      ensurePlay();
    }
  }

  // --------------------------------------------------------------------------
  // Step 2 — Services (exact catalog order preferred)
  // --------------------------------------------------------------------------
  const SERVICE_ORDER = [
    'deployment',
    'submarine',
    'managed',
    'system-integration',
    'product-reselling',
    'consulting',
    'warehousing',
    'mofn'
  ];

  const SERVICE_COPY = {
    deployment: 'End-to-end network deployment, installation, commissioning, testing and integration to support efficient project execution.',
    submarine: 'Specialised engineering solutions for submarine communication networks, including implementation, integration, optimisation, migration and management.',
    managed: 'Network operations and technical support services designed to maintain service continuity, operational efficiency and network reliability.',
    'system-integration': 'Integration of optical, IP and other telecom network technologies to support seamless connectivity and efficient network operations.',
    'product-reselling': 'Telecom equipment and technology solutions through established OEM partnerships, including Ciena and Prolabs.',
    consulting: 'Telecom engineering consultancy, network audits and technical assessments to support network planning, performance and operational improvement.',
    warehousing: 'Equipment storage, handling and logistics support to facilitate coordinated telecom project execution and deployment.',
    mofn: 'Managed optical fibre connectivity solutions designed to support high-capacity network requirements, subject to the agreed service scope.'
  };

  const servicesGrid = document.getElementById('home-services-grid');
  const servicesSlider = document.getElementById('home-services-slider');
  if (servicesGrid && data.services) {
    const byId = Object.fromEntries(data.services.map((s) => [s.id, s]));
    const ordered = SERVICE_ORDER.map((id) => byId[id]).filter(Boolean);
    const list = ordered.length ? ordered : data.services;

    const tones = ['blue', 'teal', 'green', 'navy', 'lime'];
    servicesGrid.innerHTML = list
      .map((s, i) => {
        const tone = tones[i % tones.length];
        const iconName = s.icon || 'cpu';
        const desc = SERVICE_COPY[s.id] || s.shortDesc || '';
        return `
      <article class="svc-step svc-step--${tone}" data-svc-card data-reveal="up" data-delay="${i * 70}">
        <a href="service-detail.html?service=${s.id}" class="svc-step__link">
          <span class="svc-step__icon" aria-hidden="true">${TeleindiaUI.icon(iconName)}</span>
          <span class="svc-step__panel">
            <span class="svc-step__body">
              <h3 class="svc-step__title">${s.name}</h3>
              <p class="svc-step__text">${desc}</p>
              <span class="svc-step__cta">
                <span>View Service</span>
                ${TeleindiaUI.icon('arrow-right', 'w-3.5 h-3.5')}
              </span>
            </span>
          </span>
        </a>
      </article>`;
      })
      .join('');

    TeleindiaUI.initScrollReveals?.(servicesGrid);

    // Auto-slide + controls
    const track = servicesGrid;
    const prevBtn = document.getElementById('svc-prev');
    const nextBtn = document.getElementById('svc-next');
    const progressFill = document.getElementById('svc-progress-fill');
    const cards = Array.from(track.querySelectorAll('[data-svc-card]'));
    let index = 0;
    let timer = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const AUTO_MS = 4200;

    const perView = () => {
      const w = window.innerWidth;
      if (w < 640) return 1;
      if (w < 900) return 2;
      if (w < 1280) return 3;
      return 4;
    };

    const maxIndex = () => Math.max(0, cards.length - perView());

    const goTo = (i, { soft } = {}) => {
      index = Math.max(0, Math.min(maxIndex(), i));
      const card = cards[0];
      if (!card) return;
      const step = cards[1]
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : card.getBoundingClientRect().width;
      track.style.transform = `translate3d(${-index * step}px, 0, 0)`;
      if (progressFill) {
        const pages = maxIndex() + 1;
        const widthPct = 100 / pages;
        progressFill.style.width = `${widthPct}%`;
        progressFill.style.transform = `translateX(${index * 100}%)`;
      }
      if (!soft) {
        cards.forEach((c, n) => c.classList.toggle('is-spotlight', n === index));
      }
    };

    const next = () => goTo(index >= maxIndex() ? 0 : index + 1);
    const prev = () => goTo(index <= 0 ? maxIndex() : index - 1);

    const startAuto = () => {
      window.clearInterval(timer);
      if (reduced || cards.length <= perView()) return;
      timer = window.setInterval(next, AUTO_MS);
    };

    prevBtn?.addEventListener('click', () => { prev(); startAuto(); });
    nextBtn?.addEventListener('click', () => { next(); startAuto(); });

    servicesSlider?.addEventListener('mouseenter', () => window.clearInterval(timer));
    servicesSlider?.addEventListener('mouseleave', startAuto);

    window.addEventListener('resize', () => {
      goTo(Math.min(index, maxIndex()), { soft: true });
      startAuto();
    }, { passive: true });

    goTo(0, { soft: true });
    startAuto();
  }

  // --------------------------------------------------------------------------
  // Step 4 — Sticky horizontal Journey (all milestones, one-by-one)
  // Scroll is held/pinned while traveling the roadmap; normal scroll resumes after.
  // Step 4 — Our Journey: Flowing Sine-Wave Hexagon Roadmap
  // --------------------------------------------------------------------------
  const ROADMAP_STEPS = (data.journeyRoadmap && data.journeyRoadmap.length
    ? data.journeyRoadmap
    : [
        { year: '2006', color: 'blue', title: 'Bengaluru Headquarters', img: 'assets/images/hero-telecom-noc.jpg', desc: 'Established Teleindia Networks Private Limited in Bengaluru.' },
        { year: '2025', color: 'green', title: 'ISO 14001:2015 & TIA 942 Rated-3', img: 'assets/images/corporate-facility.webp', desc: 'Environmental and data-centre readiness certifications.' }
      ]
  ).map((item, idx) => ({
    ...item,
    color: item.color || (idx % 2 === 0 ? 'blue' : 'green')
  }));

  TeleindiaUI.initJourneyRoadmap({
    steps: ROADMAP_STEPS,
    sectionId: 'journey',
    pinId: 'home-journey-pin',
    viewportId: 'home-journey-viewport',
    trackId: 'home-journey-track',
    svgId: 'hj-zigzag',
    echoId: 'hj-zigzag-echo',
    baseId: 'hj-zigzag-base',
    flowId: 'hj-zigzag-flow',
    tipId: 'hj-zigzag-tip',
    stepLabelId: 'hj-step-label',
    yearLabelId: 'hj-year-label'
  });

  // --------------------------------------------------------------------------
  // Step 5 — Why Teleindia: Core Circular Cycle + 4 Frosted Pillar Cards
  // --------------------------------------------------------------------------
  const whyPillars = [
    {
      id: 'customer-delight',
      title: 'Customer Delight',
      tag: 'Commitment',
      tone: 'blue',
      accentColor: '#4EA8FF',
      icon: 'award',
      lead: 'Focusing on every specific need of customers with:',
      items: ['Commitment', 'Integrity', 'Quality']
    },
    {
      id: 'smart-team',
      title: 'Smart Team',
      tag: 'Flexibility',
      tone: 'green',
      accentColor: '#44B649',
      icon: 'users',
      lead: 'Smart People using Technology for providing tailored solutions with:',
      items: ['Constant Evaluation', 'Efficiency', 'Flexibility'],
      quote: 'Always striving to achieve <em>“More with Less”</em> through a <em>“Less-is-More”</em> mindset'
    },
    {
      id: 'lean-process',
      title: 'Lean Process',
      tag: 'Optimize',
      tone: 'cyan',
      accentColor: '#38BDF8',
      icon: 'zap',
      lead: 'Continuously improving systems and processes using fewer resources to:',
      items: ['Optimize', 'Enhance value delivery', 'Reduce waste']
    },
    {
      id: 'sustainability-ethics',
      title: 'Sustainability & Ethics',
      tag: 'Quality · Integrity · Technology',
      tone: 'ethics',
      accentColor: '#34D399',
      icon: 'shield-check',
      lead: 'Conducting business with:',
      items: [
        'Fairness and Transparency',
        'Safety and Responsibility',
        'Environmental Care',
        'Ethical Governance'
      ]
    }
  ];

  const valuesGrid = document.getElementById('home-values-grid');
  if (valuesGrid) {
    valuesGrid.innerHTML = whyPillars
      .map(
        (p, i) => `
      <div class="why-pillar-card why-pillar-card--${p.tone}${i === 0 ? ' is-active' : ''}" data-why-card="${i}" data-tilt="5" tabindex="0" role="button" aria-pressed="${i === 0 ? 'true' : 'false'}">
        <div>
          <div class="why-pillar-card__head">
            <span class="why-pillar-card__icon" aria-hidden="true">${TeleindiaUI.icon(p.icon)}</span>
            <h3 class="why-pillar-card__title">${p.title}</h3>
          </div>
          <p class="why-pillar-card__lead">${p.lead}</p>
          <ul class="why-pillar-card__list">
            ${p.items
              .map(
                (item) => `
              <li class="why-pillar-card__item">
                <span class="why-pillar-card__bullet" aria-hidden="true">${TeleindiaUI.icon('check')}</span>
                <span>${item}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>
        ${p.quote ? `<p class="why-pillar-card__quote">${p.quote}</p>` : ''}
      </div>`
      )
      .join('');

    // Wire interactive pointer glare & 3D tilt on each pillar card
    window.TeleindiaAnim?.initTiltCards(valuesGrid);
    valuesGrid.querySelectorAll('.why-pillar-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    });
  }

  const wheelStage = document.getElementById('why-wheel-stage');
  const wheelOuter = document.getElementById('why-wheel-outer');
  const wheelInner = document.getElementById('why-wheel-inner');
  const wheelDots = document.getElementById('why-wheel-dots');
  const wheelHub = wheelStage?.querySelector('[data-why-hub]');
  const pillLabel = document.getElementById('why-wheel-pill-label');
  const pillTag = document.getElementById('why-wheel-pill-tag');
  const pillDot = wheelStage?.querySelector('.why-wheel-pill__dot');

  if (wheelStage && wheelOuter && wheelInner) {
    const CX = 220;
    const CY = 220;
    const pt = (r, deg) => {
      const rad = (deg * Math.PI) / 180;
      return {
        x: +(CX + r * Math.cos(rad)).toFixed(2),
        y: +(CY + r * Math.sin(rad)).toFixed(2)
      };
    };

    const buildChevronPath = (rIn, rOut, startDeg, endDeg, tipDeg) => {
      const rMid = (rIn + rOut) / 2;
      const p1 = pt(rOut, startDeg);
      const p2 = pt(rOut, endDeg);
      const pTip = pt(rMid, endDeg + tipDeg);
      const p3 = pt(rIn, endDeg);
      const p4 = pt(rIn, startDeg);
      const pNotch = pt(rMid, startDeg + tipDeg);
      return [
        `M ${p1.x} ${p1.y}`,
        `A ${rOut} ${rOut} 0 0 1 ${p2.x} ${p2.y}`,
        `L ${pTip.x} ${pTip.y}`,
        `L ${p3.x} ${p3.y}`,
        `A ${rIn} ${rIn} 0 0 0 ${p4.x} ${p4.y}`,
        `L ${pNotch.x} ${pNotch.y}`,
        'Z'
      ].join(' ');
    };

    const buildArcTrack = (r, startDeg, endDeg, sweepFlag) => {
      const a = pt(r, startDeg);
      const b = pt(r, endDeg);
      return `M ${a.x} ${a.y} A ${r} ${r} 0 0 ${sweepFlag} ${b.x} ${b.y}`;
    };

    const buildRingSector = (rIn, rOut, startDeg, endDeg) => {
      const p1 = pt(rOut, startDeg);
      const p2 = pt(rOut, endDeg);
      const p3 = pt(rIn, endDeg);
      const p4 = pt(rIn, startDeg);
      return [
        `M ${p1.x} ${p1.y}`,
        `A ${rOut} ${rOut} 0 0 1 ${p2.x} ${p2.y}`,
        `L ${p3.x} ${p3.y}`,
        `A ${rIn} ${rIn} 0 0 0 ${p4.x} ${p4.y}`,
        'Z'
      ].join(' ');
    };

    // 3 interlocking outer cycle arcs aligned clockwise from top:
    // Pillar 0 (Customer Delight, top) -> Pillar 2 (Lean Process, bottom-right) -> Pillar 1 (Smart Team, bottom-left)
    const outerSpecs = [
      {
        pillarIdx: 0,
        start: 205,
        end: 317,
        fill: 'url(#whyArcBlue)',
        rimLabel: 'COMMITMENT',
        rimR: 185,
        rimStart: 222,
        rimEnd: 318,
        rimSweep: 1,
        rimDy: 4,
        bodyCenterDeg: 270,
        bodyRotate: 0,
        lines: ['CUSTOMER', 'DELIGHT']
      },
      {
        pillarIdx: 2,
        start: 325,
        end: 77,
        fill: 'url(#whyArcCyan)',
        rimLabel: 'OPTIMIZE',
        rimR: 189,
        rimStart: 80,
        rimEnd: 344,
        rimSweep: 0,
        rimDy: 1,
        bodyCenterDeg: 32,
        bodyRotate: -56,
        lines: ['LEAN', 'PROCESS']
      },
      {
        pillarIdx: 1,
        start: 85,
        end: 197,
        fill: 'url(#whyArcGreen)',
        rimLabel: 'FLEXIBILITY',
        rimR: 189,
        rimStart: 202,
        rimEnd: 100,
        rimSweep: 0,
        rimDy: 1,
        bodyCenterDeg: 150,
        bodyRotate: 56,
        lines: ['SMART', 'TEAM']
      }
    ];

    wheelOuter.innerHTML = outerSpecs
      .map((s) => {
        const d = buildChevronPath(112, 202, s.start, s.end, 14);
        const rimTrack = buildArcTrack(s.rimR, s.rimStart, s.rimEnd, s.rimSweep);
        const bc = pt(151, s.bodyCenterDeg);
        const trackId = `why-rim-track-${s.pillarIdx}`;
        return `
        <g class="why-arc-group" data-why-arc="${s.pillarIdx}" tabindex="0" role="button" aria-label="${whyPillars[s.pillarIdx].title}">
          <defs>
            <path id="${trackId}" d="${rimTrack}" />
          </defs>
          <path class="why-arc-path" d="${d}" fill="${s.fill}" />
          <text class="why-arc-rim-text" dy="${s.rimDy}">
            <textPath href="#${trackId}" startOffset="50%" text-anchor="middle">${s.rimLabel}</textPath>
          </text>
          <text class="why-arc-body-text" x="${bc.x}" y="${bc.y}" text-anchor="middle"
            transform="rotate(${s.bodyRotate} ${bc.x} ${bc.y})">
            <tspan x="${bc.x}" dy="-5">${s.lines[0]}</tspan>
            <tspan x="${bc.x}" dy="18">${s.lines[1]}</tspan>
          </text>
        </g>`;
      })
      .join('');

    // Inner 3-segment core ring: Quality | Integrity | Technology (linked to Sustainability & Ethics)
    const innerSpecs = [
      { label: 'QUALITY', fill: 'url(#whyInnerQuality)', start: 144, end: 256, txtR: 77, txtStart: 148, txtEnd: 252, sweep: 1, dy: 4 },
      { label: 'INTEGRITY', fill: 'url(#whyInnerIntegrity)', start: 264, end: 16, txtR: 77, txtStart: 268, txtEnd: 12, sweep: 1, dy: 4 },
      { label: 'TECHNOLOGY', fill: 'url(#whyInnerTech)', start: 24, end: 136, txtR: 83, txtStart: 132, txtEnd: 28, sweep: 0, dy: 0 }
    ];

    wheelInner.innerHTML = innerSpecs
      .map((s, idx) => {
        const d = buildRingSector(64, 96, s.start, s.end);
        const track = buildArcTrack(s.txtR, s.txtStart, s.txtEnd, s.sweep);
        const trackId = `why-inner-track-${idx}`;
        return `
        <g class="why-inner-group" data-why-inner="3" tabindex="0" role="button" aria-label="Sustainability and Ethics — ${s.label}">
          <defs>
            <path id="${trackId}" d="${track}" />
          </defs>
          <path class="why-inner-path" d="${d}" fill="${s.fill}" />
          <text class="why-inner-text" dy="${s.dy}">
            <textPath href="#${trackId}" startOffset="50%" text-anchor="middle">${s.label}</textPath>
          </text>
        </g>`;
      })
      .join('');

    if (wheelDots) {
      wheelDots.innerHTML = whyPillars
        .map(
          (p, i) => `
        <button type="button" class="why-wheel-dot-btn${i === 0 ? ' is-active' : ''}"
          data-why-dot="${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}"
          aria-label="${p.title}"></button>`
        )
        .join('');
    }

    let active = 0;
    let timer = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INTERVAL = 3600;

    const setActive = (idx) => {
      active = (idx + whyPillars.length) % whyPillars.length;
      const item = whyPillars[active];

      wheelOuter.querySelectorAll('[data-why-arc]').forEach((g) => {
        const gIdx = Number(g.getAttribute('data-why-arc'));
        const on = gIdx === active;
        g.classList.toggle('is-active', on);
        g.classList.toggle('is-dimmed', active !== 3 && !on);
      });

      const ethicsActive = active === 3;
      wheelInner.querySelectorAll('[data-why-inner]').forEach((g) => {
        g.classList.toggle('is-active', ethicsActive);
      });
      wheelHub?.classList.toggle('is-active', ethicsActive);

      valuesGrid?.querySelectorAll('[data-why-card]').forEach((card, i) => {
        const on = i === active;
        card.classList.toggle('is-active', on);
        card.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      wheelDots?.querySelectorAll('[data-why-dot]').forEach((dot, i) => {
        const on = i === active;
        dot.classList.toggle('is-active', on);
        dot.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      if (pillLabel) pillLabel.textContent = item.title;
      if (pillTag) {
        pillTag.textContent = item.tag;
        pillTag.style.color = item.accentColor;
      }
      if (pillDot) {
        pillDot.style.background = item.accentColor;
        pillDot.style.boxShadow = `0 0 12px ${item.accentColor}`;
      }
    };

    const startAuto = () => {
      clearInterval(timer);
      if (reduced) return;
      timer = setInterval(() => setActive(active + 1), INTERVAL);
    };

    const pauseAuto = () => clearInterval(timer);

    const bindTrigger = (el, idx) => {
      el.addEventListener('click', () => {
        setActive(idx);
        startAuto();
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActive(idx);
          startAuto();
        }
      });
    };

    wheelOuter.querySelectorAll('[data-why-arc]').forEach((g) => {
      const idx = Number(g.getAttribute('data-why-arc'));
      bindTrigger(g, idx);
      g.addEventListener('mouseenter', () => {
        pauseAuto();
        setActive(idx);
      });
    });

    wheelInner.querySelectorAll('[data-why-inner]').forEach((g) => {
      bindTrigger(g, 3);
      g.addEventListener('mouseenter', () => {
        pauseAuto();
        setActive(3);
      });
    });

    if (wheelHub) {
      bindTrigger(wheelHub, 3);
      wheelHub.addEventListener('mouseenter', () => {
        pauseAuto();
        setActive(3);
      });
    }

    wheelDots?.querySelectorAll('[data-why-dot]').forEach((dot) => {
      bindTrigger(dot, Number(dot.getAttribute('data-why-dot')));
    });

    valuesGrid?.querySelectorAll('[data-why-card]').forEach((card) => {
      const idx = Number(card.getAttribute('data-why-card'));
      bindTrigger(card, idx);
      card.addEventListener('mouseenter', () => {
        pauseAuto();
        setActive(idx);
      });
      card.addEventListener('mouseleave', startAuto);
    });

    wheelStage.addEventListener('mouseenter', pauseAuto);
    wheelStage.addEventListener('mouseleave', startAuto);

    setActive(0);
    startAuto();
  }

  // --------------------------------------------------------------------------
  // Step 7 — Industries
  // --------------------------------------------------------------------------
  const INDUSTRY_COPY = {
    'telecom-operators': 'Network deployment, integration and operational support for telecommunications infrastructure.',
    'oems-partners': 'Engineering, implementation and technical support to support technology deployment and network projects.',
    enterprise: 'Network infrastructure and connectivity solutions aligned with enterprise requirements.',
    bfsi: 'Telecom and network infrastructure solutions to support connectivity requirements in banking, financial services and insurance.',
    utilities: 'Network engineering and infrastructure support for connectivity-related projects.',
    'utilities-infrastructure': 'Network engineering and infrastructure support for connectivity-related projects.'
  };

  const industriesGrid = document.getElementById('home-industries-grid');
  if (industriesGrid && data.industries) {
    industriesGrid.innerHTML = data.industries
      .slice(0, 5)
      .map((ind, i) => {
        const tone = i % 2 === 0 ? 'blue' : 'green';
        const iconSide = i % 2 === 0 ? 'top' : 'bottom';
        const copy = INDUSTRY_COPY[ind.id] || ind.shortDesc;
        return `
      <a href="industry-detail.html?industry=${ind.id}"
        class="industry-card industry-card--${tone} industry-card--icon-${iconSide} group"
        data-tilt="8" data-reveal="up" data-delay="${i * 50}">
        <span class="industry-card__glow" aria-hidden="true"></span>
        <span class="industry-card__wash" aria-hidden="true"></span>
        <span class="industry-card__icon industry-card__icon--accent" aria-hidden="true">
          ${TeleindiaUI.icon(ind.icon || 'globe')}
        </span>
        <span class="industry-card__icon industry-card__icon--bg" aria-hidden="true">
          ${TeleindiaUI.icon(ind.icon || 'globe')}
        </span>
        <div class="industry-card__body">
          
          <h3 class="industry-card__title">${ind.name}</h3>
          <p class="industry-card__text">${copy}</p>
          <span class="industry-card__link">
            Explore
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </a>`;
      })
      .join('');
    TeleindiaUI.initScrollReveals(industriesGrid);
    window.TeleindiaAnim?.initTiltCards(industriesGrid);
  }

  // Projects
  const projectsGrid = document.getElementById('home-projects-grid');
  if (projectsGrid && data.projects) {
    projectsGrid.innerHTML = data.projects
      .slice(0, 6)
      .map(
        (p, i) => `
      <a href="project-detail.html?project=${p.id || p.slug || i}" class="project-card group" data-reveal="up" data-delay="${i * 60}" data-tilt="5">
        <img src="${p.image || 'assets/images/projects-hero-corporate.jpg'}" alt="${p.title}" loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#080D18] via-[#080D18]/30 to-transparent"></div>
        <div class="project-card-info">
        <h3 class="mb-1.5 font-display text-lg font-bold text-white leading-snug group-hover:text-ti-accent transition-colors">${p.title}</h3>
          <p class="text-[11px] font-mono-tech uppercase tracking-wider text-ti-accent">${p.category || 'Project'}</p>
          ${p.year ? `<p class="mt-1 text-xs text-ti-muted">${p.year}</p>` : ''}
        </div>
      </a>`
      )
      .join('');
    TeleindiaUI.initScrollReveals(projectsGrid);
    window.TeleindiaAnim?.initTiltCards(projectsGrid);
  }

  // --------------------------------------------------------------------------
  // Step 8 — Insights categories + latest news
  // --------------------------------------------------------------------------
  const insightCats = [
    { title: 'Industry Insights', desc: 'Explore perspectives and updates on telecom networks, connectivity, technology and industry developments.', href: 'insights.html', icon: 'book' },
    { title: 'News & Announcements', desc: 'Read the latest company news, business updates and important announcements.', href: 'news.html', icon: 'newspaper' },
    { title: 'Events & Engagements', desc: 'Discover our internal celebrations, employee engagement activities and industry events.', href: 'events.html', icon: 'users' },
    { title: 'Awards & Recognition', desc: 'Learn about achievements, milestones and recognition received by our teams and organisation.', href: 'awards.html', icon: 'award' },
    { title: 'Downloads', desc: 'Access available company brochures, service information, corporate documents and other approved resources.', href: 'insights.html#downloads', icon: 'download' }
  ];

  const insightsGrid = document.getElementById('home-insights-grid');
  if (insightsGrid) {
    insightsGrid.innerHTML = insightCats
      .map(
        (c, i) => `
      <a href="${c.href}" class="insight-cat-card" data-tilt="5" data-reveal="up" data-delay="${i * 40}">
        <span class="insight-cat-card__head">
          <span class="insight-cat-card__icon" aria-hidden="true">${TeleindiaUI.icon(c.icon)}</span>
          <h3 class="insight-cat-card__title">${c.title}</h3>
        </span>
        <span class="insight-cat-card__glass">
          <p class="insight-cat-card__text">${c.desc}</p>
        </span>
      </a>`
      )
      .join('');
    TeleindiaUI.initScrollReveals(insightsGrid);
    window.TeleindiaAnim?.initTiltCards(insightsGrid);
  }

  const newsGrid = document.getElementById('home-news-grid');
  if (newsGrid && data.newsItems) {
    newsGrid.innerHTML = data.newsItems
      .slice(0, 3)
      .map(
        (n, i) => `
      <a href="news-detail.html?slug=${n.slug}" class="glass-card news-card group" data-reveal="up" data-delay="${i * 60}" data-tilt="5">
        <span class="glass-card-glow"></span>
        <img src="${n.image}" alt="" loading="lazy" />
        <div class="p-5">
        <h3 class="mb-2 font-display text-lg font-bold leading-snug group-hover:text-ti-accent transition-colors">${n.title}</h3>
        <p class="text-[11px] font-mono-tech uppercase tracking-wider text-ti-accent">${n.category || 'News'} · ${n.date || ''}</p>
          <p class="mt-2 text-sm text-ti-muted line-clamp-2">${n.summary || ''}</p>
        </div>
      </a>`
      )
      .join('');
    TeleindiaUI.initScrollReveals(newsGrid);
    window.TeleindiaAnim?.initTiltCards(newsGrid);
  }

  // Re-bind tilt only on desktop fine-pointer for remaining sections
  window.TeleindiaAnim?.initTiltCards(document.getElementById('who-we-are') || document);
  window.TeleindiaAnim?.initTiltCards(document.getElementById('vision-mission') || document);

  // Light section reveals for dynamically injected cards (once)
  window.TeleindiaAnim?.initSectionDepth?.(document);
});

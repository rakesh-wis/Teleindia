/* ==========================================================================
   Teleindia — Premium Reusable Animation System
   AOS Scroll Choreography (Up & Down) + Plush Particle Field + Glow Cards
   ========================================================================== */

(function (global) {
  'use strict';

  const prefersReduced = () =>
    global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isDesktop = () =>
    global.matchMedia && global.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches;

  const CARD_SELECTOR = [
    '.glass-card',
    '.glow-card',
    '.ti-card',
    '.ti-card-rich',
    '.svc-card',
    '.svc-glass-card',
    '.svc-step__panel',
    '.sd-glass-card',
    '.sd-cap-card',
    '.sd-showcase-glass',
    '.who-card',
    '.wwd-pillar',
    '.stat-float',
    '.why-pillar-card',
    '.vm-pillar',
    '.industry-card',
    '.project-card',
    '.vm-row',
    '.insight-cat-card',
    '.insight-card',
    '.event-card',
    '.award-card',
    '.news-card',
    '.home-cta__card',
    '.ab-glass-card',
    '.ab-csr-tile',
    '.ab-culture-card',
    '.ab-fx-card',
    '.ab-bento',
    '.ab-panel',
    '.ab-loc-card',
    '.ab-rec-card',
    '.iso-slider-card',
    '.leadership-card',
    '.ab-why-row',
    '.ab-way-card',
    '.ab-gov-quad',
    '.ab-hse-step',
    '.pd-stage-card',
    '.pd-side-card',
    '.pd-other-card',
    '.pd-hero-card',
    '.contact-touch-card',
    '.office-card',
    '.contact-form-panel',
    '.ind-card',
    '.ind-glass-card',
    '.car-card'
  ].join(', ');

  let navbarBound = false;
  let particleCanvasStarted = false;
  let aosEnterObserver = null;
  let aosExitObserver = null;

  function withGsap(cb) {
    if (global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      cb(global.gsap, global.ScrollTrigger);
      return true;
    }
    return false;
  }

  /* 1. Smooth Scroll (Lenis single-RAF coordination) */
  function initSmoothScroll() {
    if (prefersReduced()) return null;
    if (global.__tiLenis) {
      if (global.ScrollTrigger) {
        global.__tiLenis.off?.('scroll', global.ScrollTrigger.update);
        global.__tiLenis.on?.('scroll', global.ScrollTrigger.update);
      }
      return global.__tiLenis;
    }
    if (global.TeleindiaAnim && typeof global.TeleindiaAnim.initSmoothScroll === 'function') {
      return global.TeleindiaAnim.initSmoothScroll();
    }
    return null;
  }

  /* 2. Continuous Plush Blinking Particle & Light-Focus Field across Unified Background */
  function initAmbientLights() {
    if (particleCanvasStarted || !document.body) return;
    particleCanvasStarted = true;

    document.querySelectorAll('.ti-ambient-layer').forEach((el) => el.remove());

    if (prefersReduced()) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'ti-global-particles';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const PALETTE = [
      [100, 217, 255],
      [78, 168, 255],
      [68, 182, 73],
      [158, 232, 255]
    ];

    let w = 0;
    let h = 0;
    let dots = [];
    let lastTs = 0;
    const FRAME_MS = 1000 / 32;

    const buildDots = () => {
      const mobile = global.innerWidth < 768;
      const count = mobile ? 18 : 40;
      dots = Array.from({ length: count }, (_, i) => {
        const col = PALETTE[i % PALETTE.length];
        const angle = Math.random() * Math.PI * 2;
        const speed = mobile ? 0.55 + Math.random() * 0.75 : 0.75 + Math.random() * 0.95;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: mobile ? 1.5 + Math.random() * 1.8 : 1.8 + Math.random() * 2.4,
          glowR: mobile ? 16 + Math.random() * 18 : 22 + Math.random() * 26,
          rgb: col,
          phase: Math.random() * Math.PI * 2,
          driftFreq: 0.35 + Math.random() * 0.45,
          blinkSpeed: 0.8 + Math.random() * 1.5
        };
      });
    };

    const resize = () => {
      w = global.innerWidth;
      h = global.innerHeight;
      const dpr = Math.min(global.devicePixelRatio || 1, 1.35);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!dots.length) buildDots();
    };

    const draw = (ts) => {
      if (document.hidden) {
        requestAnimationFrame(draw);
        return;
      }
      requestAnimationFrame(draw);
      if (ts - lastTs < FRAME_MS) return;
      lastTs = ts;

      const t = ts * 0.001;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        d.x += d.vx + Math.cos(t * d.driftFreq + d.phase) * 0.32;
        d.y += d.vy + Math.sin(t * d.driftFreq + d.phase) * 0.28;
        if (d.x < -50) d.x = w + 50;
        if (d.x > w + 50) d.x = -50;
        if (d.y < -50) d.y = h + 50;
        if (d.y > h + 50) d.y = -50;
        d.focus = Math.pow(0.5 + 0.5 * Math.sin(t * d.blinkSpeed + d.phase), 2.8);
      }

      for (let i = 0; i < dots.length; i += 1) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j += 1) {
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15500) {
            const alpha = (1 - distSq / 15500) * (0.025 + 0.045 * Math.min(a.focus, b.focus));
            ctx.strokeStyle = `rgba(100, 217, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        const [r, g, b] = d.rgb;
        const glowRadius = d.glowR * (0.8 + 0.38 * d.focus);
        const haloAlpha = 0.05 + 0.14 * d.focus;

        const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, glowRadius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${haloAlpha.toFixed(3)})`);
        grad.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${(haloAlpha * 0.38).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        const coreAlpha = 0.14 + 0.32 * d.focus;
        const coreRadius = d.radius * (0.7 + 0.38 * d.focus);
        ctx.fillStyle = `rgba(255, 255, 255, ${coreAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, coreRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    global.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(draw);
  }

  /* 3. Illuminated Glass & Zoom Hover Cards */
  function initGlowCards(scope = document) {
    scope.querySelectorAll(CARD_SELECTOR).forEach((card) => {
      if (card.dataset.proCard === '1') return;
      card.dataset.proCard = '1';

      card.classList.add('glow-card', 'light-border', 'interactive-card');
      if (
        !card.querySelector(':scope > .ti-card-fx') &&
        (card.classList.contains('glass-card') ||
          card.classList.contains('svc-step__panel') ||
          card.classList.contains('why-pillar-card') ||
          card.classList.contains('industry-card') ||
          card.classList.contains('insight-cat-card') ||
          card.classList.contains('ab-glass-card') ||
          card.classList.contains('ab-culture-card') ||
          card.classList.contains('ab-csr-tile'))
      ) {
        const fx = document.createElement('span');
        fx.className = 'ti-card-fx';
        fx.setAttribute('aria-hidden', 'true');
        card.prepend(fx);
      }
      if (
        !card.classList.contains('svc-step__panel') &&
        !card.classList.contains('vm-board') &&
        !card.classList.contains('ab-panel') &&
        !card.classList.contains('contact-form-panel')
      ) {
        card.classList.add('hover-lift');
      }
    });
  }

  /* 4. AOS (.aos-init / .aos-animate) Choreography — Scroll Up & Down + Stagger Delays */
  const SECTION_AOS_THEMES = [
    { title: 'bounce-left', para: 'fade-right', box: 'zoom-in', cards: ['zoom-in-up', 'bounce-up', 'zoom-in', 'bounce-up'] },
    { title: 'slide-right', para: 'fade-up', box: 'zoom-out', cards: ['flip-up', 'bounce-up', 'flip-left', 'fade-up'] },
    { title: 'zoom-in', para: 'fade-left', box: 'bounce-right', cards: ['fade-up', 'zoom-in'] },
    { title: 'bounce-in', para: 'fade-up', box: 'zoom-out', cards: ['slide-left', 'slide-right', 'bounce-left', 'bounce-right'] },
    { title: 'fade-down', para: 'zoom-in', box: 'zoom-in', cards: ['bounce-left', 'bounce-right'] },
    { title: 'slide-left', para: 'fade-up', box: 'zoom-in', cards: ['flip-up', 'zoom-in-up', 'flip-left', 'bounce-up'] },
    { title: 'fade-up', para: 'slide-right', box: 'zoom-in', cards: ['bounce-right', 'bounce-left'] },
    { title: 'zoom-out', para: 'fade-up', box: 'bounce-in', cards: ['bounce-up', 'zoom-in', 'flip-up'] },
    { title: 'bounce-in', para: 'fade-up', box: 'zoom-in', cards: ['slide-left', 'zoom-in', 'slide-right'] },
    { title: 'flip-up', para: 'fade-right', box: 'zoom-in-up', cards: ['bounce-left', 'zoom-in', 'bounce-right'] }
  ];

  function ensureAosObservers() {
    if (aosEnterObserver && aosExitObserver) return;

    aosEnterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.getAttribute('data-aos-delay') || 0);
          el.style.transitionDelay = `${delay}ms`;
          requestAnimationFrame(() => {
            el.classList.add('aos-animate');
          });
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    aosExitObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) return;
          const el = entry.target;
          el.style.transitionDelay = '0ms';
          el.classList.remove('aos-animate');
        });
      },
      { threshold: 0, rootMargin: '90px 0px 90px 0px' }
    );
  }

  function initAOSAnimations(scope = document) {
    // Strip legacy [data-reveal] on all wrappers/banners so it never traps opacity at 0
    scope.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('is-visible');
      el.removeAttribute('data-reveal');
    });

    const BOX_SELECTOR = [
      '.who-media',
      '.who-showcase__frame',
      '.why-wheel-stage',
      '.projects-feature__media',
      '.ti-card-media',
      '.vm-bridge'
    ].join(', ');

    const tagAOS = (el, anim, delayMs) => {
      if (!el || el.closest('#home-hero') || el.closest('.page-hero') || el.closest('.hero-cinematic')) return;
      el.dataset.gsapBound = '1';
      if (!el.hasAttribute('data-aos')) {
        el.setAttribute('data-aos', anim);
      }
      if (!el.hasAttribute('data-aos-delay')) {
        el.setAttribute('data-aos-delay', String(Math.max(0, Math.min(1300, delayMs))));
      }
      el.classList.add('aos-init');

      if (prefersReduced()) {
        el.classList.add('aos-animate');
        return;
      }

      ensureAosObservers();
      if (el.dataset.aosObs !== '1') {
        el.dataset.aosObs = '1';
        aosEnterObserver.observe(el);
        aosExitObserver.observe(el);

        // If already visible inside current viewport on load, trigger staggered reveal right away
        const rect = el.getBoundingClientRect();
        if (rect.top < global.innerHeight * 0.94 && rect.bottom > 20) {
          const delay = Number(el.getAttribute('data-aos-delay') || 0);
          el.style.transitionDelay = `${delay}ms`;
          requestAnimationFrame(() => el.classList.add('aos-animate'));
        }
      }
    };

    const sections = Array.from(scope.querySelectorAll('main > section'));
    let contentSectionIdx = 0;

    sections.forEach((section) => {
      const isHero =
        section.id === 'home-hero' ||
        section.classList.contains('hero-cinematic') ||
        section.classList.contains('page-hero');
      if (isHero) return;

      const prof = SECTION_AOS_THEMES[contentSectionIdx % SECTION_AOS_THEMES.length];
      contentSectionIdx += 1;

      // Every section heading (excluding horizontal journey cards & inside card elements)
      const titles = Array.from(
        section.querySelectorAll('h1, h2, h3, .ti-section-title, .ab-card-title')
      ).filter((el) => !el.closest('#journey .hj-track') && !el.closest(CARD_SELECTOR) && !el.closest('.svc-step'));
      titles.forEach((el, i) => tagAOS(el, prof.title, i * 140));

      // Every section paragraph outside cards & buttons
      const paras = Array.from(section.querySelectorAll('p')).filter(
        (el) =>
          !el.closest(CARD_SELECTOR) &&
          !el.closest('.svc-step') &&
          !el.closest('#journey .hj-track') &&
          !el.closest('.btn-primary') &&
          !el.closest('.btn-outline-light') &&
          !el.closest('.hj-head__meta')
      );
      paras.forEach((el, i) => tagAOS(el, prof.para, 240 + i * 160));

      // Section CTA buttons row (non-card)
      const ctas = Array.from(section.querySelectorAll('.btn-primary, .btn-outline-light, .btn-highlight')).filter(
        (el) => !el.closest(CARD_SELECTOR) && !el.closest('.svc-step') && !el.closest('.svc-controls')
      );
      ctas.forEach((el, i) => tagAOS(el, prof.para, 360 + i * 120));

      // Media frames & visual boxes
      const boxes = Array.from(section.querySelectorAll(BOX_SELECTOR)).filter(
        (el) => !el.closest(CARD_SELECTOR) && !el.closest('.svc-step')
      );
      boxes.forEach((el, i) => tagAOS(el, prof.box, 320 + i * 160));

      // Cards & grid tiles staggered sequentially per grid container
      const cards = Array.from(section.querySelectorAll(`.svc-step, ${CARD_SELECTOR}`)).filter(
        (el) => !el.classList.contains('svc-step__panel') && !el.closest('#journey .hj-track')
      );
      const groups = new Map();
      cards.forEach((c) => {
        const key = c.parentElement || section;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(c);
      });
      groups.forEach((groupCards) => {
        groupCards.forEach((c, idx) => {
          const anim = prof.cards[idx % prof.cards.length];
          tagAOS(c, anim, 220 + (idx % 6) * 200);
        });
      });
    });
  }

  /* 5. Heading Underline Decoration (GSAP) */
  function initTextReveal(scope = document) {
    if (prefersReduced()) return;

    withGsap((gsap) => {
      Array.from(scope.querySelectorAll('main > section')).forEach((sec) => {
        if (sec.classList.contains('hero-cinematic') || sec.classList.contains('page-hero') || sec.id === 'home-hero') return;

        sec.querySelectorAll('h2.ti-section-title, .ti-section-title').forEach((h) => {
          if (h.dataset.proText === '1' || h.closest('#journey') || h.closest(CARD_SELECTOR)) return;
          h.dataset.proText = '1';
          if (!h.querySelector('.ti-heading-bar')) {
            const bar = document.createElement('span');
            bar.className = 'ti-heading-bar';
            bar.setAttribute('aria-hidden', 'true');
            h.appendChild(bar);
            gsap.fromTo(
              bar,
              { scaleX: 0, opacity: 0.25 },
              {
                scaleX: 1,
                opacity: 1,
                duration: 1.0,
                delay: 0.22,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: h,
                  start: 'top 92%',
                  end: 'bottom 8%',
                  toggleActions: 'play reverse play reverse'
                }
              }
            );
          }
        });
      });
    });
  }

  function initSectionReveal() {}
  function initStaggerCards() {}

  /* 6. Subtle Desktop Scroll Parallax Effects */
  function initParallaxEffects(scope = document) {
    if (prefersReduced() || !isDesktop()) return;

    withGsap((gsap) => {
      scope.querySelectorAll('[data-parallax]').forEach((el) => {
        if (el.dataset.proParallax === '1') return;
        el.dataset.proParallax = '1';
        const speed = Math.min(0.14, Math.max(-0.14, Number(el.getAttribute('data-parallax') || 0.08)));
        gsap.to(el, {
          yPercent: speed * 100,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: el.closest('section') || el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7
          }
        });
      });
    });
  }

  /* 7. Scroll Progress Indicator */
  function initNavbarAnimation() {
    if (navbarBound) return;
    navbarBound = true;

    let progressWrap = document.getElementById('ti-scroll-progress-wrap');
    if (!progressWrap && document.body) {
      progressWrap = document.createElement('div');
      progressWrap.id = 'ti-scroll-progress-wrap';
      progressWrap.className = 'ti-scroll-progress';
      progressWrap.setAttribute('aria-hidden', 'true');
      progressWrap.innerHTML = '<div class="ti-scroll-progress__bar" id="ti-scroll-progress-bar"></div>';
      document.body.prepend(progressWrap);
    }

    const bar = document.getElementById('ti-scroll-progress-bar');
    const updateScrollUI = () => {
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
      const ratio = Math.min(1, Math.max(0, (global.scrollY || doc.scrollTop) / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    if (global.__tiLenis && typeof global.__tiLenis.on === 'function') {
      global.__tiLenis.on('scroll', updateScrollUI);
    }
    global.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
  }

  /* 8. Centered Hero Scroll Indicator Cue */
  function initButtonInteractions() {
    const hero = document.getElementById('home-hero');
    const heroControlsRow = hero?.querySelector('.hero-controls > div');
    const heroControlsRight = hero?.querySelector('.hero-controls .flex.items-center.gap-2:last-child');
    if (hero && heroControlsRow && heroControlsRight && !document.getElementById('ti-hero-scroll-cue')) {
      const cue = document.createElement('button');
      cue.type = 'button';
      cue.id = 'ti-hero-scroll-cue';
      cue.className = 'ti-hero-scroll-cue hidden md:inline-flex';
      cue.setAttribute('aria-label', 'Scroll to Solutions section');
      cue.innerHTML = '<span class="ti-hero-scroll-cue__mouse"><span class="ti-hero-scroll-cue__wheel"></span></span><span>Scroll</span>';
      cue.addEventListener('click', () => {
        const nextSection = document.getElementById('services') || hero.nextElementSibling;
        if (!nextSection) return;
        if (global.__tiLenis && typeof global.__tiLenis.scrollTo === 'function') {
          global.__tiLenis.scrollTo(nextSection, { offset: -76, duration: 0.9 });
        } else {
          nextSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
      heroControlsRow.insertBefore(cue, heroControlsRight);
    }
  }

  function refresh(scope = document) {
    initAmbientLights(scope);
    initGlowCards(scope);
    initAOSAnimations(scope);
    initTextReveal(scope);
    initParallaxEffects(scope);
    initButtonInteractions(scope);
    if (global.ScrollTrigger) {
      global.ScrollTrigger.refresh();
    }
  }

  function initAll() {
    initSmoothScroll();
    initNavbarAnimation();
    refresh(document);
  }

  global.TeleindiaProAnim = {
    initSmoothScroll,
    initAOSAnimations,
    initSectionReveal,
    initStaggerCards,
    initGlowCards,
    initAmbientLights,
    initTextReveal,
    initParallaxEffects,
    initNavbarAnimation,
    initButtonInteractions,
    refresh,
    initAll
  };
})(window);

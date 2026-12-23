/* ==========================================================================
   Teleindia — Reusable GSAP / Lenis / Interaction Animations
   ========================================================================== */

window.TeleindiaAnim = (function () {
  const prefersReduced = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lenis = null;
  let gsapReady = false;

  function waitForGsap(cb) {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      gsapReady = true;
      cb();
      return;
    }
    let tries = 0;
    const t = setInterval(() => {
      tries += 1;
      if (window.gsap && window.ScrollTrigger) {
        clearInterval(t);
        window.gsap.registerPlugin(window.ScrollTrigger);
        gsapReady = true;
        cb();
      } else if (tries > 40) {
        clearInterval(t);
        cb();
      }
    }, 50);
  }

  function initSmoothScroll() {
    if (prefersReduced() || typeof window.Lenis !== 'function') return null;

    // Single RAF owner only — dual Lenis loops caused scroll lag
    lenis = new window.Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
      syncTouch: false
    });

    if (window.gsap && window.ScrollTrigger) {
      window.__tiLenis = lenis;
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      window.__tiLenis = lenis;
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }

    // Lighten paint while the user is actively scrolling
    let scrollIdle = null;
    lenis.on('scroll', () => {
      document.documentElement.classList.add('is-scrolling');
      clearTimeout(scrollIdle);
      scrollIdle = setTimeout(() => {
        document.documentElement.classList.remove('is-scrolling');
      }, 140);
    });

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -80, duration: 0.9 });
      });
    });

    return lenis;
  }

  function splitText(el) {
    if (!el || el.dataset.split === '1') return;
    // Skip nodes with nested markup (gradient spans, line breaks) to preserve styling
    if (el.children.length > 0) {
      el.dataset.split = 'skip';
      return;
    }
    const text = el.textContent.trim();
    el.dataset.split = '1';
    el.setAttribute('aria-label', text);
    el.innerHTML = text
      .split(' ')
      .map(
        (word) =>
          `<span class="split-line"><span class="split-word">${word}&nbsp;</span></span>`
      )
      .join('');
  }

  function revealOnScroll(scope = document) {
    if (window.TeleindiaProAnim) return;
    if (!gsapReady || prefersReduced()) {
      scope.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const gsap = window.gsap;
    const siblingRank = new Map();

    scope.querySelectorAll('[data-reveal]:not([data-gsap-bound])').forEach((el) => {
      el.dataset.gsapBound = '1';
      el.classList.add('is-visible'); // Clear CSS fallback opacity so GSAP owns reveal cleanly
      const type = el.getAttribute('data-reveal') || 'up';
      const parent = el.parentElement || scope;
      const idx = siblingRank.get(parent) || 0;
      siblingRank.set(parent, idx + 1);

      const explicitDelay = el.getAttribute('data-delay');
      const delay = explicitDelay !== null ? Number(explicitDelay) / 1000 : Math.min(0.45, idx * 0.08);
      const from = {
        opacity: 0,
        y: type === 'up' ? 30 : type === 'down' ? -24 : 0,
        x: type === 'left' ? -26 : type === 'right' ? 26 : 0,
        scale: type === 'scale' ? 0.95 : 1
      };
      gsap.fromTo(el, from, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.72,
        delay,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          end: 'bottom 8%',
          toggleActions: 'play none none reverse'
        }
      });
    });
  }

  function initSectionDepth(scope = document) {
    if (window.TeleindiaProAnim) return;
    if (!gsapReady || prefersReduced()) return;
    const gsap = window.gsap;
    const CARD_SELECTOR = [
      '.glass-card', '.ti-card', '.ti-card-rich', '.svc-card', '.value-card',
      '.why-pillar-card', '.industry-card', '.project-card', '.vm-row',
      '.insight-cat-card', '.news-card', '.home-cta__card',
      '.ab-glass-card', '.ab-csr-tile', '.ab-culture-card', '.ab-fx-card',
      '.ab-bento', '.ab-loc-card', '.ab-rec-card', '.ab-why-row',
      '.ab-gov-quad', '.ab-hse-step', '.pd-stage-card', '.pd-side-card',
      '.pd-other-card', '.contact-touch-card', '.office-card',
      '.sd-glass-card', '.ind-card', '.car-card'
    ].join(', ');

    scope.querySelectorAll('main > section').forEach((section) => {
      // Skip above-the-fold hero & sticky journey track internals
      if (section.classList.contains('hero-cinematic') || section.id === 'journey') return;

      const headings = Array.from(
        section.querySelectorAll(':scope > div > h2, :scope > div > .ti-section-head h2, .ti-section-title')
      ).filter((el) => el.dataset.depthHeading !== '1' && !el.hasAttribute('data-reveal'));

      headings.forEach((h, i) => {
        h.dataset.depthHeading = '1';
        gsap.fromTo(
          h,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: Math.min(0.24, i * 0.08),
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: h,
              start: 'top 90%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

      const cards = Array.from(section.querySelectorAll(CARD_SELECTOR)).filter(
        (card) => card.dataset.depthCard !== '1' && !card.hasAttribute('data-reveal')
      );

      if (!cards.length) return;
      cards.forEach((card, idx) => {
        card.dataset.depthCard = '1';
        gsap.fromTo(
          card,
          { y: 26, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.68,
            delay: Math.min(0.42, (idx % 6) * 0.08),
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    });
  }

  function animateHeadings(scope = document) {
    if (!gsapReady || prefersReduced()) return;
    const gsap = window.gsap;
    scope.querySelectorAll('[data-split]').forEach((el) => {
      splitText(el);
      const words = el.querySelectorAll('.split-word');
      gsap.from(words, {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.045,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%'
        }
      });
    });
  }

  function initParallax(scope = document) {
    if (!gsapReady || prefersReduced()) return;
    if (window.matchMedia('(max-width: 1023px)').matches) return;
    const gsap = window.gsap;
    scope.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = Math.min(Number(el.getAttribute('data-parallax') || 0.1), 0.12);
      gsap.to(el, {
        yPercent: speed * 100,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6
        }
      });
    });
  }

  function initMagneticButtons() {
    // Cursor-pointer magnetic pull intentionally disabled
  }

  function initTiltCards(scope = document) {
    if (prefersReduced()) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    scope.querySelectorAll('[data-tilt]').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';
      const max = Math.min(Number(card.getAttribute('data-tilt') || 6), 8);
      let ticking = false;
      let lastEvent = null;

      const apply = () => {
        ticking = false;
        if (!lastEvent) return;
        const e = lastEvent;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * max;
        const ry = (px - 0.5) * max;
        card.style.transform = `perspective(900px) translateY(-6px) scale(1.035) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      };

      card.addEventListener('mousemove', (e) => {
        lastEvent = e;
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(apply);
        }
      }, { passive: true });
      card.addEventListener('mouseleave', () => {
        lastEvent = null;
        card.style.transform = '';
      });
    });
  }

  function createNetworkCanvas(canvas) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d', { alpha: true });
    let w = 0;
    let h = 0;
    let nodes = [];
    let raf = null;
    let running = false;
    let visible = false;
    let lastTs = 0;
    const FRAME_MS = 1000 / 28; // ~28fps — enough for ambient particles

    const resize = () => {
      const parent = canvas.parentElement || canvas;
      w = parent.clientWidth;
      h = parent.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(28, Math.max(10, Math.floor((w * h) / 42000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.5
      }));
    };

    const draw = (ts) => {
      if (!running || !visible) return;
      raf = requestAnimationFrame(draw);
      if (ts - lastTs < FRAME_MS) return;
      lastTs = ts;

      ctx.clearRect(0, 0, w, h);
      const linkDist = 110;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(78, 168, 255, 0.52)';
        ctx.fill();
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(68, 182, 73, ${0.22 * (1 - dist / linkDist)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    const start = () => {
      if (running || prefersReduced()) return;
      running = true;
      lastTs = 0;
      raf = requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    };

    resize();
    window.addEventListener('resize', () => {
      resize();
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visible = entry.isIntersecting;
            if (visible) start();
            else stop();
          });
        },
        { rootMargin: '80px', threshold: 0.01 }
      );
      io.observe(canvas);
    } else if (!prefersReduced()) {
      visible = true;
      start();
    }

    return {
      destroy() {
        stop();
      }
    };
  }

  function initHorizontalDrag(container) {
    if (!container) return;
    const track = container.querySelector('[data-drag-track]');
    if (!track) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const start = (x) => {
      isDown = true;
      container.classList.add('is-dragging');
      startX = x - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    };
    const move = (x) => {
      if (!isDown) return;
      const walk = (x - container.offsetLeft - startX) * 1.35;
      container.scrollLeft = scrollLeft - walk;
    };
    const end = () => {
      isDown = false;
      container.classList.remove('is-dragging');
    };

    container.addEventListener('mousedown', (e) => start(e.pageX));
    container.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      move(e.pageX);
    });
    window.addEventListener('mouseup', end);
    container.addEventListener(
      'touchstart',
      (e) => start(e.touches[0].pageX),
      { passive: true }
    );
    container.addEventListener(
      'touchmove',
      (e) => move(e.touches[0].pageX),
      { passive: true }
    );
    container.addEventListener('touchend', end);

    // Highlight active milestone while scrolling
    const cards = track.querySelectorAll('[data-milestone]');
    const onScroll = () => {
      const mid = container.scrollLeft + container.clientWidth / 2;
      let best = null;
      let bestDist = Infinity;
      cards.forEach((card) => {
        const center = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = card;
        }
      });
      cards.forEach((c) => c.classList.toggle('is-active', c === best));
      const progress = container.querySelector('[data-timeline-progress]');
      if (progress) {
        const max = container.scrollWidth - container.clientWidth;
        const pct = max > 0 ? (container.scrollLeft / max) * 100 : 0;
        progress.style.width = `${pct}%`;
      }
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initStickyJourney(options = {}) {
    const {
      sectionSelector = '#journey',
      stackId = 'home-journey-stack',
      items = []
    } = options;

    const section = document.querySelector(sectionSelector);
    const stack = document.getElementById(stackId);
    const progressEl = section?.querySelector('[data-df-progress]');
    if (!section || !stack || !items.length) return null;

    const images = [
      'assets/images/hero-telecom-noc.jpg',
      'assets/images/telecom-tower-field.jpg',
      'assets/images/submarine-network.jpg',
      'assets/images/vis-global-hubs.svg',
      'assets/images/mofn-datacenter.jpg',
      'assets/images/section-lifecycle-dark.jpg',
      'assets/images/section-trust-dark.jpg',
      'assets/images/vis-noc-command.svg'
    ];

    const pad = (n) => String(n).padStart(2, '0');

    stack.innerHTML = items
      .map((m, i) => {
        const img = m.img || m.image || images[i % images.length];
        const year = m.year || '';
        const title = m.title || '';
        const desc = m.desc || m.description || '';
        const tag = i === 0 ? 'Origin' : i === items.length - 1 ? 'Present' : 'Milestone';
        return `
        <article class="df-journey-panel" data-df-panel="${i}" style="z-index:${i + 1}; --df-i:${i}">
          <div class="df-journey-panel__inner">
            <div class="df-journey-panel__copy">
              <div class="df-journey-panel__tags">
                <span class="df-journey-panel__tag is-live">${tag}</span>
                <span class="df-journey-panel__tag">Since 2006</span>
                <span class="df-journey-panel__tag">Total Telecom</span>
              </div>
              <p class="df-journey-panel__year">${year}</p>
              <h3 class="df-journey-panel__title">${title}</h3>
              <p class="df-journey-panel__desc">${desc}</p>
              <p class="df-journey-panel__index">Step ${pad(i + 1)} / ${pad(items.length)}</p>
            </div>
            <div class="df-journey-panel__media">
              <div class="df-journey-panel__media-frame">
                <img src="${img}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}" />
                <span class="df-journey-panel__gloss" aria-hidden="true"></span>
                <span class="df-journey-panel__orb" aria-hidden="true"></span>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join('');

    const panels = [...stack.querySelectorAll('[data-df-panel]')];
    const isMobile = () => window.matchMedia('(max-width: 767px)').matches;

    const setActive = (idx) => {
      panels.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      if (progressEl) {
        progressEl.style.width = `${((idx + 1) / panels.length) * 100}%`;
      }
    };

    const applyStackTransforms = () => {
      if (isMobile() || prefersReduced()) {
        panels.forEach((p) => {
          p.style.transform = '';
          p.style.filter = 'none';
          p.style.opacity = '1';
        });
        return;
      }

      let active = 0;
      panels.forEach((panel, i) => {
        const rect = panel.getBoundingClientRect();
        const stickyTop = parseFloat(getComputedStyle(panel).top) || 80;
        const stuck = rect.top <= stickyTop + 2;
        const next = panels[i + 1];
        const nextRect = next?.getBoundingClientRect();
        const nextProgress = next
          ? Math.min(1, Math.max(0, (stickyTop + 40 - nextRect.top) / (window.innerHeight * 0.55)))
          : 0;

        if (stuck) active = i;

        // Transform/opacity only — never animate filter blur while scrolling
        if (next && nextProgress > 0) {
          const scale = 1 - nextProgress * 0.1;
          const y = nextProgress * -28;
          const opacity = 1 - nextProgress * 0.35;
          panel.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          panel.style.filter = 'none';
          panel.style.opacity = String(Math.max(0.45, opacity));
        } else {
          panel.style.transform = '';
          panel.style.filter = 'none';
          panel.style.opacity = '1';
        }
      });

      setActive(active);
    };

    // Pointer tilt only on fine-pointer desktops
    const canTilt = !prefersReduced() && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canTilt) {
      panels.forEach((panel) => {
        const frame = panel.querySelector('.df-journey-panel__media-frame');
        if (!frame) return;
        let ticking = false;
        let lastE = null;
        panel.addEventListener('mousemove', (e) => {
          if (!panel.classList.contains('is-active')) return;
          lastE = e;
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            ticking = false;
            if (!lastE) return;
            const r = panel.getBoundingClientRect();
            const px = (lastE.clientX - r.left) / r.width - 0.5;
            const py = (lastE.clientY - r.top) / r.height - 0.5;
            frame.style.transform = `perspective(900px) rotateY(${(-2 + px * 8).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg)`;
          });
        }, { passive: true });
        panel.addEventListener('mouseleave', () => {
          lastE = null;
          frame.style.transform = '';
        });
      });
    }

    let scrollTick = false;
    const onScroll = () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        scrollTick = false;
        applyStackTransforms();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    applyStackTransforms();
    setActive(0);

    if (gsapReady && window.ScrollTrigger && !prefersReduced() && !isMobile()) {
      panels.forEach((panel) => {
        window.ScrollTrigger.create({
          trigger: panel,
          start: 'top 75%',
          end: 'bottom top',
          onEnter: () => panel.classList.add('is-active'),
          onEnterBack: () => panel.classList.add('is-active')
        });
      });
      window.ScrollTrigger.create({
        trigger: stack,
        start: 'top center',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (progressEl) progressEl.style.width = `${self.progress * 100}%`;
          applyStackTransforms();
        }
      });
    }

    return { refresh: applyStackTransforms };
  }

  function initScrollJourney(options = {}) {
    // Back-compat: prefer sticky stack when new markup exists
    if (document.getElementById('home-journey-stack')?.hasAttribute('data-df-stack') || document.querySelector('[data-df-stack]')) {
      return initStickyJourney({
        sectionSelector: options.sectionSelector || '#journey',
        stackId: options.trackId === 'home-journey-track' ? 'home-journey-stack' : (options.stackId || 'home-journey-stack'),
        items: options.items || []
      });
    }

    const {
      sectionSelector = '#journey',
      trackId = 'home-journey-track',
      items = []
    } = options;

    const section = document.querySelector(sectionSelector);
    const scrollWrap = section?.querySelector('[data-journey-scroll]');
    const rail = section?.querySelector('[data-journey-rail]');
    const track = document.getElementById(trackId);
    const orb = section?.querySelector('[data-journey-orb]');

    if (!section || !scrollWrap || !rail || !track || !items.length) return null;

    const yearEl = section.querySelector('[data-journey-year]');
    const indexEl = section.querySelector('[data-journey-index]');
    const totalEl = section.querySelector('[data-journey-total]');
    const titleEl = section.querySelector('[data-journey-title]');
    const progressEl = section.querySelector('[data-journey-progress]');
    const pad = (n) => String(n).padStart(2, '0');
    if (totalEl) totalEl.textContent = pad(items.length);

    const CARD_W = Math.min(560, window.innerWidth * 0.78);
    const GAP = Math.max(360, window.innerWidth * 0.42);
    const START_X = Math.max(280, window.innerWidth * 0.38);

    track.innerHTML = items
      .map((m, i) => {
        const side = i % 2 === 0 ? 'is-above' : 'is-below';
        const left = START_X + i * GAP;
        return `
        <article class="ti-journey-card ${side}" data-journey-card="${i}" style="left:${left}px; width:${CARD_W}px; margin-left:-${CARD_W / 2}px;">
          <div class="ti-journey-card__inner">
            <span class="ti-journey-card__gloss" aria-hidden="true"></span>
            <span class="ti-journey-card__liquid" aria-hidden="true"></span>
            <div class="ti-journey-card__media">
              <img src="${m.img || m.image || 'assets/images/hero-telecom-noc.jpg'}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}" />
            </div>
            <div class="ti-journey-card__body">
              <span class="ti-journey-card__year">${m.year}</span>
              <h3>${m.title}</h3>
              <p>${m.desc || m.description || ''}</p>
            </div>
          </div>
        </article>`;
      })
      .join('');

    const totalWidth = START_X + (items.length - 1) * GAP + CARD_W;
    rail.style.width = `${totalWidth + window.innerWidth}px`;

    // Scroll length ~ one viewport per milestone
    const scrollLength = Math.max(items.length * 0.72, 4);
    scrollWrap.style.height = `${scrollLength * 100}vh`;

    const cards = [...track.querySelectorAll('[data-journey-card]')];
    let active = 0;

    const updateMeta = (idx) => {
      active = idx;
      const item = items[idx];
      if (!item) return;
      if (yearEl) yearEl.textContent = item.year;
      if (indexEl) indexEl.textContent = pad(idx + 1);
      if (titleEl) titleEl.textContent = item.title;
      if (progressEl) progressEl.style.width = `${((idx + 1) / items.length) * 100}%`;
      cards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
    };

    const applyProgress = (progress) => {
      const maxX = totalWidth - window.innerWidth * 0.55;
      const x = -progress * maxX;
      rail.style.transform = `translate3d(${x}px, 0, 0)`;

      const center = window.innerWidth * 0.42;
      let best = 0;
      let bestDist = Infinity;

      cards.forEach((card, i) => {
        const left = START_X + i * GAP + x;
        const dist = Math.abs(left - center);
        const t = Math.min(1, dist / (window.innerWidth * 0.55));
        const above = card.classList.contains('is-above');
        const rotX = (above ? -1 : 1) * (8 + t * 14);
        const y = (above ? -1 : 1) * t * 36;
        const scale = 1 - t * 0.12;
        const opacity = 1 - t * 0.55;

        card.style.opacity = String(Math.max(0.2, opacity));
        card.style.filter = 'none';
        card.style.transform = `translate3d(0, ${y}px, 0) rotateX(${rotX}deg) scale(${scale})`;

        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });

      if (orb) {
        const wave = Math.sin(progress * Math.PI * items.length) * 42;
        orb.style.transform = `translate3d(${progress * (maxX * 0.15)}px, ${wave}px, 0)`;
      }

      updateMeta(best);
    };

    const isMobile = () => window.matchMedia('(max-width: 767px)').matches;

    const bindDesktopScroll = () => {
      if (isMobile() || prefersReduced()) {
        applyProgress(0);
        cards.forEach((c) => {
          c.style.opacity = '1';
          c.style.filter = 'none';
          c.style.transform = 'none';
        });
        return null;
      }

      if (gsapReady && window.ScrollTrigger) {
        const gsap = window.gsap;
        const tween = { p: 0 };
        const st = gsap.to(tween, {
          p: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: scrollWrap,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            onUpdate: () => applyProgress(tween.p)
          }
        });
        applyProgress(0);
        return st;
      }

      // Fallback without GSAP
      const onScroll = () => {
        const rect = scrollWrap.getBoundingClientRect();
        const total = scrollWrap.offsetHeight - window.innerHeight;
        const scrolled = Math.min(Math.max(-rect.top, 0), total);
        applyProgress(total > 0 ? scrolled / total : 0);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return { kill: () => window.removeEventListener('scroll', onScroll) };
    };

    const st = bindDesktopScroll();

    // Mouse-enter intensifies depth (premium feel)
    const sticky = section.querySelector('.ti-journey__sticky');
    sticky?.addEventListener('mousemove', (e) => {
      if (isMobile() || prefersReduced()) return;
      const r = sticky.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const activeCard = track.querySelector('.ti-journey-card.is-active .ti-journey-card__inner');
      if (activeCard) {
        activeCard.style.transform = `rotateY(${px * 8}deg) rotateX(${-py * 6}deg)`;
      }
    });
    sticky?.addEventListener('mouseleave', () => {
      const activeCard = track.querySelector('.ti-journey-card.is-active .ti-journey-card__inner');
      if (activeCard) activeCard.style.transform = '';
    });

    return { applyProgress, destroy: () => st?.kill?.() };
  }

  function initJourneyStack(options = {}) {
    const {
      deckId = 'home-journey-stack',
      stageSelector = '[data-journey-stack]',
      items = []
    } = options;

    const stackRoot = document.getElementById(deckId);
    const stackStage = stackRoot
      ? stackRoot.closest(stageSelector) || document.querySelector(stageSelector)
      : document.querySelector(stageSelector);

    if (!stackRoot || !stackStage || !items.length) return null;

    const scope = stackStage.closest('section') || document;
    const pad = (n) => String(n).padStart(2, '0');
    const yearEl = scope.querySelector('[data-stack-year]');
    const indexEl = scope.querySelector('[data-stack-index]');
    const totalEl = scope.querySelector('[data-stack-total]');
    const titleEl = scope.querySelector('[data-stack-title]');
    const progressEl = scope.querySelector('[data-stack-progress]');
    const prevBtn = scope.querySelector('[data-stack-prev]');
    const nextBtn = scope.querySelector('[data-stack-next]');

    if (totalEl) totalEl.textContent = pad(items.length);

    stackRoot.innerHTML = items
      .map(
        (m, i) => `
      <article class="journey-stack-card" data-stack-card="${i}" role="listitem" aria-hidden="${i === 0 ? 'false' : 'true'}">
        <span class="journey-stack-card-glow" aria-hidden="true"></span>
        <div class="journey-stack-card-media">
          <img src="${m.img || m.image || 'assets/images/hero-telecom-noc.jpg'}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}" />
        </div>
        <div class="journey-stack-card-body">
          <span class="journey-stack-card-year">${m.year}</span>
          <h3>${m.title}</h3>
          <p>${m.desc || m.description || ''}</p>
        </div>
      </article>`
      )
      .join('');

    let active = 0;
    let dragging = false;
    let startY = 0;
    let startX = 0;
    let dragDelta = 0;
    let animating = false;
    const THRESHOLD = 70;
    const VISIBLE_DEPTH = 4;

    const updateMeta = () => {
      const item = items[active];
      if (!item) return;
      if (yearEl) yearEl.textContent = item.year;
      if (indexEl) indexEl.textContent = pad(active + 1);
      if (titleEl) titleEl.textContent = item.title;
      if (progressEl) progressEl.style.width = `${((active + 1) / items.length) * 100}%`;
    };

    const layout = (dragY = 0) => {
      const cards = stackRoot.querySelectorAll('[data-stack-card]');
      cards.forEach((card) => {
        const i = Number(card.getAttribute('data-stack-card'));
        const offset = i - active;

        if (offset < 0) {
          card.style.opacity = '0';
          card.style.pointerEvents = 'none';
          card.style.filter = 'none';
          card.style.transform = 'translate3d(-120%, -18%, 0) rotateY(-28deg) rotateZ(-8deg) scale(0.88)';
          card.classList.remove('is-top');
          card.setAttribute('aria-hidden', 'true');
          return;
        }

        if (offset > VISIBLE_DEPTH) {
          card.style.opacity = '0';
          card.style.pointerEvents = 'none';
          card.style.transform = `translate3d(0, ${VISIBLE_DEPTH * 18}px, ${-VISIBLE_DEPTH * 60}px) scale(${1 - VISIBLE_DEPTH * 0.05})`;
          card.classList.remove('is-top');
          card.setAttribute('aria-hidden', 'true');
          return;
        }

        const depth = offset;
        const y = depth * 18 + (depth === 0 ? dragY * 0.35 : 0);
        const z = -depth * 58;
        const scale = 1 - depth * 0.055;
        const rotX = depth * 2.2 + (depth === 0 ? dragY * 0.04 : 0);
        const rotY = depth === 0 ? dragY * -0.02 : depth * -1.5;
        const opacity = depth === 0 ? 1 : Math.max(0.35, 1 - depth * 0.18);

        card.style.opacity = String(opacity);
        card.style.pointerEvents = depth === 0 ? 'auto' : 'none';
        card.style.filter = depth === 0 ? 'none' : `brightness(${1 - depth * 0.08})`;
        card.style.zIndex = String(100 - depth);
        card.style.transform = `translate3d(0, ${y}px, ${z}px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;
        card.classList.toggle('is-top', depth === 0);
        card.setAttribute('aria-hidden', depth === 0 ? 'false' : 'true');
      });
      updateMeta();
    };

    const go = (next) => {
      if (animating) return;
      const clamped = Math.max(0, Math.min(items.length - 1, next));
      if (clamped === active) {
        layout(0);
        return;
      }

      animating = true;
      const cards = stackRoot.querySelectorAll('[data-stack-card]');
      const currentCard = cards[active];
      const goingForward = clamped > active;

      if (goingForward && currentCard) {
        currentCard.classList.add('is-exit');
        currentCard.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease';
        currentCard.style.transform = 'translate3d(-118%, -22%, 40px) rotateY(-32deg) rotateZ(-10deg) scale(0.9)';
        currentCard.style.opacity = '0';
      } else if (!goingForward) {
        const incoming = cards[clamped];
        if (incoming) {
          incoming.style.transition = 'none';
          incoming.style.opacity = '0';
          incoming.style.transform = 'translate3d(-110%, -18%, 20px) rotateY(-26deg) rotateZ(-8deg) scale(0.92)';
          void incoming.offsetWidth;
          incoming.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease';
        }
      }

      window.setTimeout(() => {
        active = clamped;
        cards.forEach((c) => {
          c.classList.remove('is-exit');
          c.style.transition = '';
        });
        layout(0);
        animating = false;
      }, goingForward ? 280 : 60);
    };

    const onPointerDown = (clientX, clientY) => {
      if (animating) return;
      dragging = true;
      dragDelta = 0;
      startX = clientX;
      startY = clientY;
      stackStage.classList.add('is-dragging', 'has-interacted');
      stackRoot.querySelectorAll('[data-stack-card]').forEach((c) => {
        if (c.classList.contains('is-top')) c.style.transition = 'none';
      });
    };

    const onPointerMove = (clientX, clientY) => {
      if (!dragging) return;
      const dy = clientY - startY;
      const dx = clientX - startX;
      dragDelta = dy + dx * 0.35;
      layout(Math.max(-140, Math.min(140, dragDelta)));
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      stackStage.classList.remove('is-dragging');
      stackRoot.querySelectorAll('[data-stack-card]').forEach((c) => {
        c.style.transition = '';
      });
      if (dragDelta > THRESHOLD) go(active + 1);
      else if (dragDelta < -THRESHOLD) go(active - 1);
      else layout(0);
      dragDelta = 0;
    };

    // Hover activates stack — scroll/drag then steps one by one
    let hoverActive = false;
    stackStage.addEventListener('mouseenter', () => {
      hoverActive = true;
      stackStage.classList.add('is-hover-active');
    });
    stackStage.addEventListener('mouseleave', () => {
      hoverActive = false;
      stackStage.classList.remove('is-hover-active');
      if (!dragging) layout(0);
    });

    stackStage.addEventListener('mousedown', (e) => {
      e.preventDefault();
      onPointerDown(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onPointerUp);

    stackStage.addEventListener(
      'touchstart',
      (e) => {
        const t = e.touches[0];
        onPointerDown(t.clientX, t.clientY);
      },
      { passive: true }
    );
    stackStage.addEventListener(
      'touchmove',
      (e) => {
        if (!dragging) return;
        const t = e.touches[0];
        onPointerMove(t.clientX, t.clientY);
      },
      { passive: true }
    );
    stackStage.addEventListener('touchend', onPointerUp);

    let wheelLock = false;
    const onWheelStep = (e) => {
      if (!hoverActive && stackStage.getAttribute('data-stack-scroll') === 'true') return;
      if (wheelLock || animating) return;
      if (Math.abs(e.deltaY) < 12) return;
      e.preventDefault();
      wheelLock = true;
      stackStage.classList.add('has-interacted');
      go(active + (e.deltaY > 0 ? 1 : -1));
      window.setTimeout(() => {
        wheelLock = false;
      }, 480);
    };
    stackStage.addEventListener('wheel', onWheelStep, { passive: false });

    prevBtn?.addEventListener('click', () => {
      stackStage.classList.add('has-interacted');
      go(active - 1);
    });
    nextBtn?.addEventListener('click', () => {
      stackStage.classList.add('has-interacted');
      go(active + 1);
    });

    stackStage.setAttribute('tabindex', '0');
    stackStage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        go(active + 1);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        go(active - 1);
      }
    });

    if (!prefersReduced()) {
      stackStage.addEventListener('mousemove', (e) => {
        if (dragging || animating) return;
        const top = stackRoot.querySelector('.journey-stack-card.is-top');
        if (!top) return;
        const r = stackStage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        top.style.transform = `translate3d(0, 0, 0) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) scale(1)`;
      });
      stackStage.addEventListener('mouseleave', () => {
        if (!dragging) layout(0);
      });
    }

    layout(0);
    return { go, layout };
  }

  function initCountersGSAP(scope = document) {
    if (!gsapReady) return;
    const gsap = window.gsap;
    scope.querySelectorAll('[data-counter]').forEach((el) => {
      if (el.dataset.gsapCounter === '1') return;
      el.dataset.gsapCounter = '1';
      const target = parseFloat(el.getAttribute('data-counter'));
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
        }
      });
    });
  }

  function boot(options = {}) {
    waitForGsap(() => {
      if (!options.skipLenis) initSmoothScroll();
      revealOnScroll();
      animateHeadings();
      initParallax();
      initMagneticButtons();
      initTiltCards();
      initCountersGSAP();
      initSectionDepth();

      document.querySelectorAll('[data-network-canvas]').forEach((c) => createNetworkCanvas(c));
      document.querySelectorAll('[data-drag-scroll]').forEach((c) => initHorizontalDrag(c));

      if (typeof options.onReady === 'function') options.onReady();
    });
  }

  return {
    boot,
    initSmoothScroll,
    revealOnScroll,
    animateHeadings,
    initParallax,
    initMagneticButtons,
    initTiltCards,
    initSectionDepth,
    createNetworkCanvas,
    initHorizontalDrag,
    initJourneyStack,
    initScrollJourney,
    initStickyJourney,
    splitText,
    prefersReduced
  };
})();

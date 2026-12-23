/* ==========================================================================
   Teleindia — Main Entry Orchestrator (All Pages)
   Boots & refreshes animations cleanly after initial load and dynamic renders
   ========================================================================== */

(function () {
  'use strict';

  let refreshTimer = null;
  const scheduleRefresh = () => {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      if (window.TeleindiaProAnim) {
        window.TeleindiaProAnim.refresh(document);
      }
    }, 60);
  };

  function bootMain() {
    if (!window.TeleindiaProAnim) return;

    window.TeleindiaProAnim.initAll();

    // Observe dynamic DOM injections (services slider, filters, industry cards, projects)
    const mainEl = document.querySelector('main');
    if (mainEl && 'MutationObserver' in window) {
      const mo = new MutationObserver((mutations) => {
        const added = mutations.some((m) => m.addedNodes && m.addedNodes.length > 0);
        if (added) scheduleRefresh();
      });
      mo.observe(mainEl, { childList: true, subtree: true });
    }

    window.addEventListener(
      'load',
      () => {
        if (window.TeleindiaProAnim) {
          window.TeleindiaProAnim.refresh(document);
        }
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMain, { once: true });
  } else {
    bootMain();
  }
})();

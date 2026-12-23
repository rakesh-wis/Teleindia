/* ==========================================================================
   Contact Us Page — Frosted Glass UI, Interactive Enquiry Picker & Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  TeleindiaUI.initPage('contact');

  const data = window.TELEINDIA_DATA;
  if (!data) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function attachGlassTilt(scope = document) {
    if (prefersReduced || !finePointer) return;
    scope.querySelectorAll('.contact-anim-card').forEach((card) => {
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
        card.style.setProperty('--rx', `${(-ny * 3.6).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 3.6).toFixed(2)}deg`);
        card.classList.add('contact-tilt-active');
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('contact-tilt-active');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    });
  }

  // Interactive "Get in Touch" card -> syncs Enquiry Type dropdown and scrolls to form
  const enquirySelect = document.getElementById('eq-enquiry-type');
  const touchCards = Array.from(document.querySelectorAll('[data-enquiry-pick]'));

  if (touchCards.length && enquirySelect) {
    touchCards.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-enquiry-pick');
        enquirySelect.value = val;
        touchCards.forEach((c) => c.classList.toggle('is-picked', c === btn));
        const formSection = document.getElementById('contact-form');
        if (formSection) formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    enquirySelect.addEventListener('change', () => {
      touchCards.forEach((c) => c.classList.toggle('is-picked', c.getAttribute('data-enquiry-pick') === enquirySelect.value));
    });
  }

  // Render Our Offices
  const officesWrap = document.getElementById('contact-offices-grid');
  if (officesWrap) {
    officesWrap.innerHTML = data.company.offices.map((off, idx) => `
      <article class="office-card contact-anim-card overflow-hidden group ${idx === 0 ? 'is-selected' : ''}" data-reveal="up" data-delay="${idx * 70}">
        <div class="ti-card-media office-card__flag-media office-card__place-media">
          <img class="office-card__flag-bg office-card__place-bg" src="${off.image}" alt="${off.place || off.city}" loading="lazy" />
          <div class="ti-card-media-overlay office-card__flag-overlay"></div>
          <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span class="office-card__flag-chip">
              <img src="${off.flag}" alt="${off.flagAlt || off.region}" loading="lazy" />
              <span>${off.region}</span>
            </span>
            <span class="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur border border-white/20 text-[10px] font-semibold text-ti-highlight uppercase">${off.badge}</span>
          </div>
          <div class="absolute bottom-3.5 left-4 right-4">
           
            <h3 class="font-display text-xl font-bold text-white drop-shadow">${off.city}</h3>
          </div>
        </div>
        <div class="p-6">
          <p class="text-ti-muted text-sm leading-relaxed">${off.address}</p>
          <div class="mt-2 pt-2 border-t border-white/10 space-y-1.5 text-ti-muted text-sm">
            <p><span class="text-white/85 font-medium">Phone:</span> <a href="tel:${off.phone.replace(/\s/g, '')}" class="hover:text-ti-accent transition-colors">${off.phone}</a></p>
            <p><span class="text-white/85 font-medium">Email:</span> <a href="mailto:${off.email}" class="hover:text-ti-accent transition-colors">${off.email}</a></p>
            <p><span class="text-white/85 font-medium">Hours:</span> ${off.hours}</p>
          </div>
        </div>
      </article>
    `).join('');
    TeleindiaUI.initScrollReveals(officesWrap);
  }

  // Render Stay Connected Social Channels
  const socialWrap = document.getElementById('contact-social-links');
  if (socialWrap) {
    socialWrap.innerHTML = `
      <a href="https://wa.me/918041238900?text=Hello%20Teleindia%2C%20I%20would%20like%20to%20enquire%20about%20your%20telecom%20solutions." target="_blank" rel="noopener noreferrer" class="contact-social-btn" aria-label="WhatsApp">${TeleindiaUI.icon('whatsapp', 'w-5 h-5')}</a>
      <a href="mailto:info@teleindia.com" class="contact-social-btn" aria-label="Email Teleindia">${TeleindiaUI.icon('mail', 'w-5 h-5')}</a>
      <a href="tel:+918041238900" class="contact-social-btn" aria-label="Call Teleindia">${TeleindiaUI.icon('phone', 'w-5 h-5')}</a>
      <a href="about.html#presence" class="contact-social-btn" aria-label="Teleindia Network">${TeleindiaUI.icon('linkedin', 'w-5 h-5')}</a>
    `;
  }

  // Enquiry Form Submission
  const form = document.getElementById('contact-enquiry-form');
  const successBox = document.getElementById('contact-success-box');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('eq-name')?.value?.trim() || 'Partner';
      const topic = enquirySelect?.value || 'Enquiry';

      if (submitBtn) {
        submitBtn.classList.add('is-sending');
        submitBtn.querySelector('.contact-submit-label').textContent = 'Submitting…';
      }

      await new Promise((r) => setTimeout(r, 650));

      if (successBox) {
        successBox.classList.remove('hidden');
        successBox.innerHTML = `
          <div class="flex items-start gap-3">
            <span class="mt-0.5 w-6 h-6 rounded-full bg-ti-highlight text-ti-bg flex items-center justify-center shrink-0">${TeleindiaUI.icon('check')}</span>
            <div>
              <h4 class="font-display font-bold text-white">Thank you, ${name}. Your enquiry has been received.</h4>
              <p class="text-sm text-ti-muted mt-1">Our team will review your ${topic} details and respond shortly.</p>
            </div>
          </div>
        `;
      }
      form.reset();
      touchCards.forEach((c) => c.classList.remove('is-picked'));
      TeleindiaUI.showToast('Enquiry submitted successfully');

      if (submitBtn) {
        submitBtn.classList.remove('is-sending');
        submitBtn.querySelector('.contact-submit-label').textContent = 'Submit Enquiry';
      }
    });
  }

  attachGlassTilt(document);
});

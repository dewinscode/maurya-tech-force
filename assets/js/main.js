/* ==========================================================================
   MAURYA TECH FORCE PRIVATE LIMITED — FRONTEND INTERACTIONS
   Pure client-side JS (zero backend required)
   ========================================================================== */

const SITE_CONFIG = {
  companyName: 'Maurya Tech Force Private Limited',
  cin: 'U78100BR2026PTC090613',
  phoneRaw: '9162692632',
  phoneDisplay: '+91 91626 92632',
  whatsappNumber: '919162692632',
  emailInfo: 'info@mauryatechforce.com',
  emailHr: 'hr@mauryatechforce.com',
  addressShort: 'Village + Post Tungi, District Nalanda, Bihar - 803216'
};

/* Sample Open Roles Catalog — easily editable */
const OPEN_ROLES = [
  {
    id: 'MTF-PRD-01',
    title: 'Production & Assembly Operator',
    category: 'manufacturing',
    categoryLabel: 'Manufacturing',
    qualification: '10th / 12th / ITI (Any Trade)',
    locations: 'Pune, Chennai, Bengaluru, Noida',
    workType: 'Full-Time · Shift Based',
    fee: '0% Fee'
  },
  {
    id: 'MTF-QC-02',
    title: 'Quality Control (QC) Technician',
    category: 'engineering',
    categoryLabel: 'Engineering',
    qualification: 'ITI / Diploma (Mech, Elec, ECE)',
    locations: 'Hyderabad, Sri City, Gurugram',
    workType: 'Full-Time · Industry Payroll',
    fee: '0% Fee'
  },
  {
    id: 'MTF-LOG-03',
    title: 'Warehouse & Dispatch Associate',
    category: 'logistics',
    categoryLabel: 'Logistics',
    qualification: '10th / 12th / Graduate',
    locations: 'Patna, Delhi NCR, Kolkata, Mumbai',
    workType: 'Full-Time · Rapid Onboarding',
    fee: '0% Fee'
  },
  {
    id: 'MTF-IT-04',
    title: 'Junior Software / Web Developer',
    category: 'it',
    categoryLabel: 'IT & Tech',
    qualification: 'B.Tech (CSE / IT) / BCA / MCA',
    locations: 'Remote / Noida / Bengaluru',
    workType: 'Full-Time / Apprenticeship',
    fee: '0% Fee'
  },
  {
    id: 'MTF-ENG-05',
    title: 'Graduate Engineer Trainee (GET)',
    category: 'engineering',
    categoryLabel: 'Engineering',
    qualification: 'B.Tech / Diploma (All Branches)',
    locations: 'Pune, Jamshedpur, Ahmedabad',
    workType: 'Full-Time · Structured Training',
    fee: '0% Fee'
  },
  {
    id: 'MTF-IT-06',
    title: 'IT Support & Data Operations Executive',
    category: 'it',
    categoryLabel: 'IT & Tech',
    qualification: 'B.Tech / Graduate (Basic Computer)',
    locations: 'Patna, Gurugram, Hyderabad',
    workType: 'Full-Time · Day / Rotational Shift',
    fee: '0% Fee'
  }
];

/* Helpers */
function $(sel, scope = document) {
  return scope.querySelector(sel);
}

function $$(sel, scope = document) {
  return Array.from(scope.querySelectorAll(sel));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateRef(prefix = 'MTF') {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-2026-${num}`;
}

function waUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* Toast Notification */
let toastTimer;
function showToast(msg) {
  let toast = $('#site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span></span>
    `;
    document.body.appendChild(toast);
  }
  toast.querySelector('span').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* Copy CIN */
function initCopyCin() {
  $$('[data-copy-cin]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-cin') || SITE_CONFIG.cin;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied CIN: ${value}`);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast(`Copied CIN: ${value}`);
      }
    });
  });
}

/* Sticky Header Shadow */
function initHeader() {
  const header = $('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Mobile Drawer */
function initMobileDrawer() {
  const toggle = $('#mobile-toggle');
  const drawer = $('#mobile-drawer');
  if (!toggle || !drawer) return;

  const open = () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
  };

  const close = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
  };

  toggle.addEventListener('click', open);
  $$('[data-close-drawer]', drawer).forEach((el) => el.addEventListener('click', close));
  $$('a', drawer).forEach((link) => link.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) close();
  });
}

/* Generic Tab Switcher */
function initTabs(groupSelector, btnSelector, panelAttr) {
  $$(groupSelector).forEach((group) => {
    const buttons = $$(btnSelector, group);
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        buttons.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        const scope = group.closest('[data-tab-scope]') || document;
        $$(`[${panelAttr}]`, scope).forEach((panel) => {
          panel.classList.toggle('active', panel.getAttribute(panelAttr) === target);
        });
      });
    });
  });
}

/* Render Open Roles Grid */
function initRolesBoard() {
  const grid = $('#roles-grid');
  if (!grid) return;

  let activeFilter = 'all';
  let query = '';

  const render = () => {
    const filtered = OPEN_ROLES.filter((role) => {
      const matchCat = activeFilter === 'all' || role.category === activeFilter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.qualification.toLowerCase().includes(q) ||
        role.locations.toLowerCase().includes(q) ||
        role.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="roles-empty">
          <strong>No matching openings found.</strong>
          <p style="margin-top:6px;font-size:13.5px;">Try clearing your search or submit a general free registration — our HR desk will match your profile.</p>
          <button type="button" class="btn btn-primary btn-sm" style="margin-top:14px;" data-open-apply="General Registration">Register Free Anyway</button>
        </div>
      `;
      bindModalTriggers(grid);
      return;
    }

    grid.innerHTML = filtered
      .map(
        (role) => `
      <article class="role-card">
        <div class="role-card-top">
          <h3>${escapeHtml(role.title)}</h3>
          <span class="role-fee-badge">${escapeHtml(role.fee)}</span>
        </div>
        <div class="role-meta">
          <div class="role-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            <span>${escapeHtml(role.qualification)}</span>
          </div>
          <div class="role-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${escapeHtml(role.locations)}</span>
          </div>
          <div class="role-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>${escapeHtml(role.workType)}</span>
          </div>
        </div>
        <div class="role-footer">
          <span class="role-cat">${escapeHtml(role.categoryLabel)}</span>
          <button type="button" class="btn btn-dark btn-sm" data-open-apply="${escapeHtml(role.title)}">
            Apply Free
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </article>
    `
      )
      .join('');

    bindModalTriggers(grid);
  };

  $$('[data-role-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-role-filter');
      $$('[data-role-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });

  const searchInput = $('#roles-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value;
      render();
    });
  }

  /* Quick chips inside hero card */
  $$('[data-quick-role]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cat = chip.getAttribute('data-quick-role');
      const targetBtn = $(`[data-role-filter="${cat}"]`);
      if (targetBtn) targetBtn.click();
      const rolesSection = $('#roles');
      if (rolesSection) rolesSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  render();
}

/* Modal System (Apply Job + Hire Talent) */
function openModal(modalId) {
  const modal = $(`#${modalId}`);
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (!$('.modal.open') && !$('#mobile-drawer.open')) {
    document.body.classList.remove('modal-open');
  }
}

function renderSuccessHtml({ title, message, refId, waMessage }) {
  return `
    <div class="success-state">
      <div class="success-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      </div>
      <h3>${escapeHtml(title)}</h3>
      <p style="font-size:14px;color:#475569;line-height:1.6;">${escapeHtml(message)}</p>
      <div class="ref-box">Ref ID: ${escapeHtml(refId)}</div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:6px;">
        <a class="btn btn-whatsapp" href="${waUrl(waMessage)}" target="_blank" rel="noopener noreferrer">
          Send Directly on WhatsApp
        </a>
        <button type="button" class="btn btn-outline" data-close-modal>Close</button>
      </div>
    </div>
  `;
}

function bindModalTriggers(scope = document) {
  $$('[data-open-apply]', scope).forEach((btn) => {
    btn.addEventListener('click', () => {
      const roleTitle = btn.getAttribute('data-open-apply') || 'General Candidate Registration';
      const modal = $('#apply-modal');
      if (!modal) return;
      const formWrap = $('#apply-form-wrap');
      const successWrap = $('#apply-success-wrap');
      if (formWrap) formWrap.style.display = 'block';
      if (successWrap) successWrap.innerHTML = '';
      const roleInput = $('#apply-role');
      if (roleInput) roleInput.value = roleTitle;
      const subtitle = $('#apply-modal-subtitle');
      if (subtitle) subtitle.textContent = `Applying for: ${roleTitle} (100% Zero Candidate Fee)`;
      openModal('apply-modal');
    });
  });

  $$('[data-open-hire]', scope).forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.getAttribute('data-open-hire') || '';
      const modal = $('#hire-modal');
      if (!modal) return;
      const formWrap = $('#hire-form-wrap');
      const successWrap = $('#hire-success-wrap');
      if (formWrap) formWrap.style.display = 'block';
      if (successWrap) successWrap.innerHTML = '';
      const svcInput = $('#hire-service');
      if (svcInput && service) svcInput.value = service;
      openModal('hire-modal');
    });
  });
}

function initModals() {
  $$('.modal').forEach((modal) => {
    $$('[data-close-modal]', modal).forEach((el) => {
      el.addEventListener('click', () => closeModal(modal));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $$('.modal.open').forEach((m) => closeModal(m));
    }
  });

  bindModalTriggers();

  /* Candidate Application Form Submit */
  const applyForm = $('#apply-form');
  if (applyForm) {
    applyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#apply-name').value.trim();
      const phone = $('#apply-phone').value.trim();
      const qual = $('#apply-qual').value;
      const role = $('#apply-role').value.trim();
      const city = $('#apply-city').value.trim() || 'Not specified';

      if (!name || phone.replace(/\D/g, '').length < 10) {
        showToast('Please enter your full name and valid 10-digit phone number.');
        return;
      }

      const refId = generateRef('CAND');
      const waMessage = `Hello Maurya Tech Force Pvt. Ltd.,\nI have submitted a Free Job Application.\n\nRef ID: ${refId}\nName: ${name}\nPhone: ${phone}\nQualification: ${qual}\nRole: ${role}\nPreferred Location: ${city}\n\nPlease share the next steps.`;

      $('#apply-form-wrap').style.display = 'none';
      const successWrap = $('#apply-success-wrap');
      successWrap.innerHTML = renderSuccessHtml({
        title: 'Application Recorded!',
        message: 'Thank you for registering with Maurya Tech Force Private Limited. Because this site is frontend-only, tap below to send your details instantly to our HR Desk on WhatsApp.',
        refId,
        waMessage
      });
      $$('[data-close-modal]', successWrap).forEach((el) =>
        el.addEventListener('click', () => closeModal($('#apply-modal')))
      );
      applyForm.reset();
      showToast(`Reference ${refId} ready — send via WhatsApp!`);
    });
  }

  /* Employer Hire Request Form Submit */
  const hireForm = $('#hire-form');
  if (hireForm) {
    hireForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = $('#hire-company').value.trim();
      const contact = $('#hire-contact').value.trim();
      const phone = $('#hire-phone').value.trim();
      const service = $('#hire-service').value;
      const count = $('#hire-count').value.trim() || 'TBD';
      const location = $('#hire-location').value.trim() || 'Pan-India';

      if (!company || !contact || phone.replace(/\D/g, '').length < 10) {
        showToast('Please complete company name, contact name & valid phone number.');
        return;
      }

      const refId = generateRef('CORP');
      const waMessage = `Hello Maurya Tech Force Pvt. Ltd.,\nWe would like to discuss a Manpower Requirement.\n\nRef ID: ${refId}\nCompany: ${company}\nContact Person: ${contact}\nPhone: ${phone}\nService Needed: ${service}\nHeadcount: ${count}\nWork Location: ${location}`;

      $('#hire-form-wrap').style.display = 'none';
      const successWrap = $('#hire-success-wrap');
      successWrap.innerHTML = renderSuccessHtml({
        title: 'Manpower Inquiry Ready!',
        message: 'Your requirement summary is prepared. Tap below to share it directly with our corporate staffing desk on WhatsApp for fast turnaround.',
        refId,
        waMessage
      });
      $$('[data-close-modal]', successWrap).forEach((el) =>
        el.addEventListener('click', () => closeModal($('#hire-modal')))
      );
      hireForm.reset();
      showToast(`Corporate Inquiry ${refId} prepared!`);
    });
  }
}

/* Hero Portal Forms */
function initHeroForms() {
  const jobSearchForm = $('#hero-job-form');
  if (jobSearchForm) {
    jobSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const qual = $('#hero-qual').value;
      const roleCat = $('#hero-cat').value;
      const targetBtn = $(`[data-role-filter="${roleCat}"]`);
      if (targetBtn) targetBtn.click();
      const searchInput = $('#roles-search-input');
      if (searchInput && qual !== 'all') {
        searchInput.value = qual;
        searchInput.dispatchEvent(new Event('input'));
      } else if (searchInput) {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
      }
      const section = $('#roles');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const empForm = $('#hero-emp-form');
  if (empForm) {
    empForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = $('#hero-service').value;
      const count = $('#hero-headcount').value.trim();
      const city = $('#hero-city').value.trim();
      const modal = $('#hire-modal');
      if (modal) {
        const svcSelect = $('#hire-service');
        const cntInput = $('#hire-count');
        const locInput = $('#hire-location');
        if (svcSelect) svcSelect.value = service;
        if (cntInput && count) cntInput.value = count;
        if (locInput && city) locInput.value = city;
        const formWrap = $('#hire-form-wrap');
        const successWrap = $('#hire-success-wrap');
        if (formWrap) formWrap.style.display = 'block';
        if (successWrap) successWrap.innerHTML = '';
        openModal('hire-modal');
      }
    });
  }
}

/* Contact Page / Section Form */
function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = $('#contact-type').value;
    const name = $('#contact-name').value.trim();
    const phone = $('#contact-phone').value.trim();
    const email = $('#contact-email').value.trim();
    const msg = $('#contact-msg').value.trim();

    if (!name || phone.replace(/\D/g, '').length < 10 || !msg) {
      showToast('Please fill your name, valid phone number & message.');
      return;
    }

    const refId = generateRef('INQ');
    const waMessage = `Hello Maurya Tech Force Pvt. Ltd.,\nNew Website Inquiry (${type})\n\nRef ID: ${refId}\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nMessage: ${msg}`;

    const feedback = $('#contact-feedback');
    if (feedback) {
      feedback.innerHTML = `
        <div class="fraud-notice" style="margin-top:14px;flex-direction:column;align-items:flex-start;gap:10px;">
          <div style="display:flex;gap:8px;align-items:center;font-weight:700;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Inquiry Prepared — Ref: <span class="mono">${escapeHtml(refId)}</span>
          </div>
          <p style="font-size:13px;">Since this is a frontend-only site, click below to send this message directly via WhatsApp or Email.</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <a class="btn btn-whatsapp btn-sm" href="${waUrl(waMessage)}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
            <a class="btn btn-outline btn-sm" href="mailto:${SITE_CONFIG.emailInfo}?subject=${encodeURIComponent('Website Inquiry ' + refId + ' - ' + type)}&body=${encodeURIComponent(waMessage)}">Send via Email</a>
          </div>
        </div>
      `;
    }
    showToast(`Inquiry ${refId} ready to send!`);
    form.reset();
  });
}

/* FAQ Accordion */
function initFaq() {
  $$('.faq-item').forEach((item) => {
    const btn = $('.faq-question', item);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      const list = item.closest('.faq-list');
      if (list) {
        $$('.faq-item.open', list).forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            const b = $('.faq-question', other);
            if (b) b.setAttribute('aria-expanded', 'false');
          }
        });
      }
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  });
}

/* Scroll Reveal */
function initScrollReveal() {
  const items = $$('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* Year Auto Update */
function initYear() {
  $$('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* Boot */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileDrawer();
  initCopyCin();
  initTabs('.portal-tabs', '.portal-tab', 'data-portal-panel');
  initTabs('.process-tabs', '.track-tab', 'data-process-panel');
  initTabs('.faq-tabs', '.track-tab', 'data-faq-panel');
  initRolesBoard();
  initModals();
  initHeroForms();
  initContactForm();
  initFaq();
  initScrollReveal();
  initYear();
});

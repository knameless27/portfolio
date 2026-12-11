/* Portfolio app: i18n (ES default / EN, persisted), renders, nav, reveal, contact form (mailto / WhatsApp). */
'use strict';

const LANG_KEY = 'ag-lang';
const CONTACT_EMAIL = 'andresgvelasquezdev@gmail.com';
const WHATSAPP_NUMBER = '573142093286';

const ICONS = {
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
  browser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><circle cx="6.5" cy="6.5" r=".6" fill="currentColor"/><circle cx="9.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.5 7.5 15.5 16.5M18 6a3 3 0 0 0-3-3M6 18a3 3 0 0 0 3 3"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

function projectVisual(kind) {
  const grid = '<defs><pattern id="pg" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0v28" fill="none" stroke="rgba(148,163,184,.10)" stroke-width="1"/></pattern></defs><rect width="480" height="270" fill="url(#pg)"/>';
  if (kind === 'health') {
    return `<svg viewBox="0 0 480 270" class="project-art" aria-hidden="true">${grid}
      <rect x="70" y="55" width="150" height="160" rx="12" class="art-panel"/><rect x="92" y="80" width="106" height="10" rx="5" class="art-bar"/><rect x="92" y="104" width="80" height="8" rx="4" class="art-bar-dim"/><rect x="92" y="126" width="92" height="8" rx="4" class="art-bar-dim"/>
      <circle cx="115" cy="168" r="10" class="art-accent-fill"/><rect x="92" y="192" width="106" height="10" rx="5" class="art-bar"/>
      <path d="M300 150h60M330 120v60" stroke-width="14" stroke-linecap="round" class="art-plus"/>
      <rect x="255" y="55" width="150" height="160" rx="12" class="art-panel"/><path d="M275 165l20 14 34-34" fill="none" stroke-width="6" stroke-linecap="round" stroke="var(--accent)" class="art-check"/>
      <rect x="275" y="195" width="110" height="9" rx="4.5" class="art-bar-dim"/></svg>`;
  }
  if (kind === 'finance') {
    return `<svg viewBox="0 0 480 270" class="project-art" aria-hidden="true">${grid}
      <rect x="60" y="150" width="46" height="70" rx="8" class="art-col"/>
      <rect x="130" y="115" width="46" height="105" rx="8" class="art-col"/>
      <rect x="200" y="135" width="46" height="85" rx="8" class="art-col-dim"/>
      <rect x="270" y="80" width="46" height="140" rx="8" class="art-col"/>
      <rect x="340" y="95" width="46" height="125" rx="8" class="art-col-accent"/>
      <path d="M60 130 176 92 246 112 316 66 420 84" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" class="art-line"/>
      <rect x="60" y="40" width="180" height="34" rx="17" class="art-panel"/><rect x="78" y="52" width="110" height="10" rx="5" class="art-bar"/></svg>`;
  }
  if (kind === 'logistics') {
    return `<svg viewBox="0 0 480 270" class="project-art" aria-hidden="true">${grid}
      <path d="M80 200 C180 90 300 220 400 80" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10" class="art-route"/>
      <circle cx="80" cy="200" r="12" class="art-accent-fill"/><circle cx="240" cy="150" r="9" class="art-mid-fill"/><circle cx="400" cy="80" r="12" class="art-accent-fill"/>
      <rect x="52" y="226" width="110" height="30" rx="15" class="art-panel"/><rect x="312" y="30" width="120" height="30" rx="15" class="art-panel"/>
      <rect x="200" y="185" width="96" height="52" rx="10" class="art-panel"/><rect x="216" y="202" width="64" height="8" rx="4" class="art-bar"/><rect x="216" y="218" width="44" height="8" rx="4" class="art-bar-dim"/></svg>`;
  }
  return `<svg viewBox="0 0 480 270" class="project-art" aria-hidden="true">${grid}
    <rect x="90" y="60" width="300" height="150" rx="14" class="art-panel"/>
    <rect x="90" y="60" width="300" height="34" rx="14" class="art-topbar"/>
    <circle cx="116" cy="77" r="5" class="art-accent-fill"/><circle cx="136" cy="77" r="5" class="art-mid-fill"/><circle cx="156" cy="77" r="5" class="art-mid-fill"/>
    <rect x="116" y="115" width="150" height="11" rx="5.5" class="art-bar"/><rect x="116" y="140" width="105" height="9" rx="4.5" class="art-bar-dim"/><rect x="116" y="164" width="190" height="9" rx="4.5" class="art-bar-dim"/>
    <rect x="300" y="150" width="64" height="30" rx="15" class="art-accent-fill"/></svg>`;
}

/* ---------- state ---------- */
let lang = 'es';
try {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === 'en' || saved === 'es') lang = saved;
} catch (e) { /* localStorage unavailable */ }

const t = (path) => {
  const dict = I18N[lang] || I18N.es;
  const val = path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), dict);
  if (val !== undefined) return val;
  return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), I18N.es);
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fill = (tpl, vars) => String(tpl).replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? String(vars[k]) : ''));

/* ---------- renderers ---------- */
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SERVICES.map((s) => `
    <article class="service-card reveal">
      <span class="service-icon">${ICONS[s.icon] || ICONS.layers}</span>
      <h3>${esc(s.title[lang])}</h3>
      <p>${esc(s.desc[lang])}</p>
      <a class="service-cta" href="#contact" data-service="${esc(s.id)}">${esc(t('services.cta'))} ${ICONS.arrow}</a>
    </article>`).join('');
  grid.querySelectorAll('[data-service]').forEach((a) => {
    a.addEventListener('click', () => {
      const sel = document.getElementById('fType');
      if (sel) { sel.value = a.getAttribute('data-service'); clearError(sel, 'errType'); }
    });
  });
}

function renderExperience() {
  const list = document.getElementById('experienceTimeline');
  list.innerHTML = EXPERIENCE.map((job) => `
    <li class="timeline-item reveal${job.current ? ' is-current' : ''}">
      <span class="timeline-dot" aria-hidden="true"></span>
      <article class="timeline-card">
        <p class="job-period">${esc(job.period[lang])}${job.current ? ` · <span class="current-tag">${esc(t('experience.current'))}</span>` : ''}</p>
        <h3>${esc(job.role[lang])} <span class="job-company">@ ${esc(job.company)}</span></h3>
        <ul class="job-bullets">${job.bullets[lang].map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        <ul class="chips" aria-label="${esc(t('projects.stackLabel'))}">${job.stack.map((c) => `<li class="chip">${esc(c)}</li>`).join('')}</ul>
      </article>
    </li>`).join('');
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="project-card reveal">
      <div class="project-visual">${projectVisual(p.visual)}</div>
      <div class="project-body">
        <p class="project-category">${esc(p.category[lang])}</p>
        <h3>${esc(p.title[lang])}</h3>
        <p>${esc(p.desc[lang])}</p>
        ${p.metric ? `<p class="project-metric"><strong>${esc(p.metric.value)}</strong> ${esc(p.metric.label[lang])}</p>` : ''}
        <ul class="chips" aria-label="${esc(t('projects.stackLabel'))}">${p.stack.map((c) => `<li class="chip">${esc(c)}</li>`).join('')}</ul>
      </div>
    </article>`).join('');
}

function renderStack() {
  const grid = document.getElementById('stackGrid');
  grid.innerHTML = STACK_GROUPS.map((g) => `
    <article class="stack-card reveal">
      <h3>${esc(g.title[lang])}</h3>
      <ul class="stack-items">${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      ${g.note ? `<p class="stack-note">${esc(g.note[lang])}</p>` : ''}
    </article>`).join('');
}

function renderProjectTypes() {
  const sel = document.getElementById('fType');
  if (!sel) return;
  const current = sel.value;
  const labels = PROJECT_TYPES[lang];
  sel.innerHTML = `<option value="" disabled selected>${esc(t('form.type'))}</option>` +
    PROJECT_TYPE_KEYS.map((k) => `<option value="${esc(k)}">${esc(labels[k])}</option>`).join('');
  if (PROJECT_TYPE_KEYS.includes(current)) sel.value = current;
  else sel.selectedIndex = 0;
}

/* ---------- language ---------- */
function applyLanguage(next, save = true) {
  lang = next === 'en' ? 'en' : 'es';
  if (save) { try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ } }
  document.documentElement.lang = lang;

  document.title = t('meta.title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.getAttribute('data-i18n')); });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-btn') === lang));
    btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === lang);
  });

  renderServices();
  renderExperience();
  renderProjects();
  renderStack();
  renderProjectTypes();
  bindReveal();
  updateMenuButtonLabel();
  clearAllErrors();
}

/* ---------- nav: mobile menu, header state, scrollspy ---------- */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
function updateMenuButtonLabel() {
  if (!menuBtn) return;
  const open = mobileMenu && !mobileMenu.hidden;
  menuBtn.setAttribute('aria-label', t(open ? 'nav.menu.close' : 'nav.menu.open'));
  menuBtn.setAttribute('aria-expanded', String(open));
}
function closeMobileMenu() {
  if (mobileMenu) mobileMenu.hidden = true;
  updateMenuButtonLabel();
}
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.hidden = !mobileMenu.hidden;
    updateMenuButtonLabel();
  });
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mobileMenu.hidden) { closeMobileMenu(); menuBtn.focus(); } });
}

const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
}, { passive: true });

const spySections = ['home', 'services', 'experience', 'projects', 'contact'];
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.nav-link').forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
spySections.forEach((id) => { const s = document.getElementById(id); if (s) spyObserver.observe(s); });

/* ---------- reveal on scroll ---------- */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver = null;
function bindReveal() {
  const els = document.querySelectorAll('.reveal:not(.is-visible)');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
  }
  els.forEach((el) => revealObserver.observe(el));
}

/* ---------- contact form: validation + mailto / WhatsApp ---------- */
const form = document.getElementById('contactForm');
const fields = {
  name: document.getElementById('fName'),
  email: document.getElementById('fEmail'),
  company: document.getElementById('fCompany'),
  type: document.getElementById('fType'),
  message: document.getElementById('fMessage')
};
const errEls = {
  name: document.getElementById('errName'),
  email: document.getElementById('errEmail'),
  type: document.getElementById('errType'),
  message: document.getElementById('errMessage')
};
const statusEl = document.getElementById('formStatus');

function setError(fieldEl, errEl, msg) {
  if (errEl) { errEl.textContent = msg; errEl.hidden = false; }
  if (fieldEl) { fieldEl.classList.add('is-invalid'); fieldEl.setAttribute('aria-invalid', 'true'); }
}
function clearError(fieldEl, errId) {
  const errEl = errId ? document.getElementById(errId) : null;
  if (errEl) { errEl.textContent = ''; errEl.hidden = true; }
  if (fieldEl) { fieldEl.classList.remove('is-invalid'); fieldEl.removeAttribute('aria-invalid'); }
}
function clearAllErrors() {
  Object.entries(errEls).forEach(([key, el]) => {
    if (el) { el.textContent = ''; el.hidden = true; }
    const f = fields[key];
    if (f) { f.classList.remove('is-invalid'); f.removeAttribute('aria-invalid'); }
  });
  if (statusEl) statusEl.textContent = '';
}

function validate() {
  clearAllErrors();
  let firstInvalid = null;
  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const type = fields.type.value;
  const message = fields.message.value.trim();

  if (!name) { setError(fields.name, errEls.name, t('form.errName')); firstInvalid = fields.name; }
  if (!email) { setError(fields.email, errEls.email, t('form.errEmailEmpty')); firstInvalid = firstInvalid || fields.email; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError(fields.email, errEls.email, t('form.errEmailInvalid')); firstInvalid = firstInvalid || fields.email; }
  if (!type) { setError(fields.type, errEls.type, t('form.errType')); firstInvalid = firstInvalid || fields.type; }
  if (!message) { setError(fields.message, errEls.message, t('form.errMessage')); firstInvalid = firstInvalid || fields.message; }

  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

function composeMessages() {
  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const company = fields.company.value.trim();
  const typeKey = fields.type.value;
  const typeLabel = (PROJECT_TYPES[lang] && PROJECT_TYPES[lang][typeKey]) || typeKey;
  const message = fields.message.value.trim();
  const subject = fill(t('form.mailSubject'), { type: typeLabel });
  const bodyLines = [
    `${t('form.name')}: ${name}`,
    `${t('form.email')}: ${email}`
  ];
  if (company) bodyLines.push(`${t('form.company')}: ${company}`);
  bodyLines.push(`${t('form.type')}: ${typeLabel}`, '', message);
  const body = bodyLines.join('\n');
  const waText = fill(t('form.waText'), { name, type: typeLabel, message });
  return { subject, body, waText };
}

function sendByEmail() {
  if (!validate()) return;
  const { subject, body } = composeMessages();
  statusEl.textContent = t('form.statusOk');
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function sendByWhatsapp() {
  if (!validate()) return;
  const { waText } = composeMessages();
  statusEl.textContent = t('form.statusOk');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank', 'noopener');
}

if (form) {
  form.addEventListener('submit', (e) => { e.preventDefault(); sendByEmail(); });
  const waBtn = document.getElementById('submitWhatsapp');
  if (waBtn) waBtn.addEventListener('click', sendByWhatsapp);
  Object.entries(fields).forEach(([key, el]) => {
    if (!el) return;
    el.addEventListener('input', () => clearError(el, errEls[key] ? errEls[key].id : null));
    el.addEventListener('change', () => clearError(el, errEls[key] ? errEls[key].id : null));
  });
}

/* ---------- init ---------- */
document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang-btn')));
});
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

applyLanguage(lang, false);

#!/usr/bin/env node
/* Build validation for the static portfolio. Exit 1 on any failure. No deps. */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));
const failures = [];
const check = (cond, msg) => { if (!cond) failures.push(msg); else console.log('ok - ' + msg); };

/* Files */
['index.html', 'assets/styles.css', 'assets/favicon.svg', 'assets/me.webp', 'js/i18n.js', 'js/main.js', 'CNAME']
  .forEach((f) => check(exists(f), `exists: ${f}`));

const html = read('index.html');
const css = read('assets/styles.css');
const i18nSrc = read('js/i18n.js');
const mainSrc = read('js/main.js');

/* Syntax-check JS */
for (const f of ['js/i18n.js', 'js/main.js']) {
  try { new Function(read(f)); check(true, `syntax: ${f}`); }
  catch (e) { check(false, `syntax ${f}: ${e.message}`); }
}

/* HTML basics */
check(/<html lang="es">/.test(html), 'html lang="es" (default)');
check(/<meta name="description"/.test(html), 'meta description');
check(/property="og:title"/.test(html) && /property="og:description"/.test(html) && /property="og:image"/.test(html), 'Open Graph tags');
check(/name="twitter:card"/.test(html), 'Twitter card');
check(/rel="canonical"/.test(html), 'canonical');
check((html.match(/<h1[\s>]/g) || []).length === 1, 'exactly one <h1>');
['home', 'services', 'experience', 'projects', 'contact'].forEach((id) =>
  check(html.includes(`id="${id}"`), `section #${id}`));
check(html.includes('https://wa.me/573142093286'), 'WhatsApp link');
check(html.includes('mailto:andresgvelasquezdev@gmail.com'), 'email link');
check(html.includes('https://www.linkedin.com/in/acgv22'), 'LinkedIn link (source of truth)');
check(html.includes('https://github.com/knameless27'), 'GitHub link');
check(html.includes('tel:+573142093286'), 'phone link');
check(!/lorem ipsum|TODO|FIXME|placeholder text/i.test(html + mainSrc + css), 'no placeholder/TODO content');
check(!/shutterstock|postimg/i.test(html + mainSrc + i18nSrc), 'no hotlinked stock images');

/* i18n parity: ES and EN dictionaries must expose the same keys */
const I18N = require(path.join(root, 'js/i18n.js'));
const keys = (obj, prefix = '', out = []) => {
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) keys(v, p, out);
    else out.push(p);
  }
  return out;
};
const esKeys = keys(I18N.I18N.es).sort();
const enKeys = keys(I18N.I18N.en).sort();
check(JSON.stringify(esKeys) === JSON.stringify(enKeys),
  `i18n ES/EN key parity (${esKeys.length} keys)`);

const missing = esKeys.filter((k) => !enKeys.includes(k));
if (missing.length) console.log('  missing in EN: ' + missing.join(', '));

/* Content data sanity */
check(I18N.SERVICES.length === 6, '6 services');
check(I18N.EXPERIENCE.length === 3, '3 experiences');
check(I18N.PROJECTS.length === 4, '4 projects');
const allStack = I18N.STACK_GROUPS.flatMap((g) => g.items);
['Vue.js', 'React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', '.NET 8', 'C#', 'Entity Framework Core', 'REST APIs', 'SQL Server', 'Docker', 'GitHub Actions', 'Linux', 'Clean Architecture', 'JWT']
  .forEach((t) => check(allStack.includes(t), `stack includes ${t}`));

/* Every data-i18n key used in HTML must exist in ES dict */
const dict = I18N.I18N.es;
const hasKey = (p) => p.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), dict) !== undefined;
[...html.matchAll(/data-i18n(?:-[a-z]+)?="([^"]+)"/g)].forEach((m) =>
  check(hasKey(m[1]), `i18n key used: ${m[1]}`));

/* Anchors resolve */
const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
[...html.matchAll(/href="#([^"]+)"/g)].forEach((m) =>
  check(ids.has(m[1]), `anchor #${m[1]} resolves`));

if (failures.length) {
  console.error(`\nVALIDATION FAILED (${failures.length}):`);
  failures.forEach((f) => console.error(' - ' + f));
  process.exit(1);
}
console.log('\nAll validation checks passed.');

# Andrés Camilo Gonzalez — Portfolio

Premium personal brand site positioning Andrés as a **custom software developer for businesses**:
business management systems, web applications, APIs/integrations, process automation, and dashboards.

Live domain: `knameless.ca` (see `CNAME`) · GitHub Pages.

## Stack (unchanged from the original repo)

Zero-dependency static site — no framework, no build step, no bundler:

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 in root `index.html` |
| Styles | Hand-written CSS design system in `assets/styles.css` |
| Behaviour | Vanilla JS: `js/i18n.js` (strings/content) + `js/main.js` (rendering, nav, form) |
| Hosting | GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) |

Migrating to a framework was not justified: the redesign is fully achievable statically,
keeps Core Web Vitals excellent, and removes supply-chain/build risk.

## Run locally

Any static server works, e.g.:

```bash
python3 -m http.server 8000
# or: npx serve .
```

Open `http://localhost:8000`.

## Validate

```bash
node scripts/validate.cjs   # also runs in CI on every push/PR
```

Checks JS syntax, SEO/OG/Twitter tags, single `<h1>`, section anchors, ES/EN key parity,
stack/content completeness, real contact links, and absence of placeholder/stock content.

## Internationalization (ES / EN)

- Default language: **Spanish**; toggle in the header switches instantly (no reload).
- Choice persists in `localStorage` under key `ag-lang`; `<html lang>` and the
  `<title>`/meta description update with the language.
- All copy lives in `js/i18n.js` — static text via `data-i18n` attributes, dynamic
  lists (services, experience, projects, stack, form types) rendered from the same
  bilingual data objects. Keep `es`/`en` dictionaries in parity (validator enforces it).

## Contact form (no fake backend)

There is no server endpoint. The form validates input client-side, then opens the
visitor's own app with the message pre-filled:

- **Enviar por correo** → `mailto:andresgvelasquezdev@gmail.com` with subject/body.
- **Enviar por WhatsApp** → `https://wa.me/573142093286?text=…`.

The form note on the page says this explicitly. Nothing is stored or sent by the site.

## Deployment — GitHub Actions → GitHub Pages

Workflow: `.github/workflows/deploy.yml`

1. `validate` job (push/PR): JS syntax + `scripts/validate.cjs`.
2. `deploy` job (push to `main` only): assembles a clean `_site/` artifact
   (`index.html`, `CNAME`, `assets/`, `js/`) and publishes it with
   `actions/deploy-pages`.

**One-time repository setting required** (no secrets needed):

> Settings → Pages → Build and deployment → Source: **GitHub Actions**

Until that source is switched from "Deploy from a branch", the `deploy` job will
report that Pages is not configured for Actions; the site keeps being served from
the branch in the meantime. No repository secrets are used by this workflow.

## Content rules honoured

- Source-of-truth profile/skills/experience from the redesign brief; no invented
  clients, metrics, certifications, or technologies (e.g. the old copy's Laravel/PHP
  stack and "150% revenue" claim were removed). The only metric shown is the
  documented ~40% internal-process efficiency improvement (Tu Clínica Hispana).
- Project visuals are abstract illustrations of solution categories — not product
  screenshots and not employer-confidential material. Hotlinked stock images from
  the previous version were removed.
- Machine-readable profile: JSON-LD `ProfessionalService` in `index.html`.

## Structure

```
index.html                  # all sections, SEO/OG/Twitter/JSON-LD, i18n hooks
assets/styles.css           # design system (dark charcoal, teal accent, responsive)
assets/favicon.svg          # AG monogram favicon
assets/me.webp              # portrait used in hero + OG image
js/i18n.js                  # ES/EN strings + services/experience/projects/stack data
js/main.js                  # language state, renderers, nav/scrollspy, reveal, form
scripts/validate.cjs        # CI validation (node, zero deps)
.github/workflows/deploy.yml
CNAME                       # knameless.ca
```

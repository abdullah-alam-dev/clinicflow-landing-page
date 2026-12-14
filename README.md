<div align="center">

![Animated ClinicFlow hero — a glowing ECG heartbeat line draws itself across a dark navy panel beneath the ClinicFlow name, beside a pulsing clinic cross](docs/readme/hero-heartbeat.svg)

# 🏥 ClinicFlow

### The waiting room, reimagined — digital tokens, an LCD queue, and an Urdu voice calling the next patient.

**A six-page, framework-free SaaS landing site for a concept clinic-management system built for Pakistani clinics — hand-written HTML, CSS and vanilla JavaScript, with a live animated reception dashboard in the hero.**

*Watch token `T-32` get called, the queue shuffle forward, and the counters tick — then flip pricing to yearly and watch every plan re-price itself. No framework. No build step. Just the web platform, used well.*

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Open_ClinicFlow-00C9B1?style=for-the-badge)](https://abdullah-alam-dev.github.io/clinicflow-landing-page/)
[![HTML5](https://img.shields.io/badge/HTML5-semantic-E34F26?style=flat-square&logo=html5&logoColor=white)](#-the-proof)
[![CSS3](https://img.shields.io/badge/CSS3-hand--written-1572B6?style=flat-square&logo=css3&logoColor=white)](#-the-proof)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#-the-proof)
[![No Build Step](https://img.shields.io/badge/build_step-none-0A1628?style=flat-square)](#-quickstart)
[![GitHub Pages](https://img.shields.io/badge/hosted_on-GitHub_Pages-222222?style=flat-square&logo=github&logoColor=white)](#-quickstart)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

| 🗂️ Pages | 💻 Hand-written code | 📱 Responsive breakpoints | ⚙️ JS modules | 💸 Pricing plans | 🩺 Workflow steps |
|:---:|:---:|:---:|:---:|:---:|:---:|
| **6** | **3,144 lines** | **5** | **9** | **3** | **6** |
| Home → Contact | 1,510 HTML · 1,158 CSS · 476 JS | 1100 → 560 px | in one `script.js` | ₨5,000–25,000/mo | arrival → prescription |

### 👉 [**Open the live site**](https://abdullah-alam-dev.github.io/clinicflow-landing-page/) 👈

[🚀 First 60 seconds](#-your-first-60-seconds) · [🔄 How it works](#-how-it-works) · [🧾 The proof](#-the-proof) · [♿ Accessibility](#-accessibility-built-in--not-bolted-on) · [⚡ Quickstart](#-quickstart) · [🗺️ Repo map](#-repo-map) · [⚠️ Honest limitations](#-honest-limitations) · [🛣️ Roadmap](#-roadmap)

![ClinicFlow home page hero on desktop — dark navy design, teal accents, and the animated reception dashboard calling token T-32](screenshots/desktop-hero.png)

</div>

> [!NOTE]
> ClinicFlow is a **concept product** and this repo is its **marketing site** — the testimonials, statistics, people and clinic names on the pages are illustrative placeholders, and the site labels them that way. Everything claimed below about *the website itself* is verifiable in this repo.

---

## 🚀 Your first 60 seconds

Open the [live site](https://abdullah-alam-dev.github.io/clinicflow-landing-page/) and try these, in order:

1. **Watch the hero dashboard breathe.** Every **3.8 seconds** it calls the next token (`T-32 → T-33 → …`), flashes the token, rotates the room and patient name, nudges the waiting count, and re-renders the "Up Next" queue — a tiny simulated reception desk in plain JavaScript.
2. **Flip the [pricing toggle](https://abdullah-alam-dev.github.io/clinicflow-landing-page/pricing.html).** Monthly ⇄ yearly re-prices all three plans with a sliding indicator: Starter ₨5,000 → **₨4,000/mo**, Professional ₨12,000 → **₨9,600**, Enterprise ₨25,000 → **₨20,000** — each note recalculates the annual total and the exact saving, and the change is announced to screen readers.
3. **Break the [contact form](https://abdullah-alam-dev.github.io/clinicflow-landing-page/contact.html) on purpose.** Submit it empty, type a non-Pakistani phone number, or write a 5-character message — every field answers with its own inline, screen-reader-wired error. Fix them all and you get a loading state, a success panel, and a toast.
4. **Shrink the window / grab your phone.** Five breakpoints (1100, 992, 960, 768, 560 px) collapse the layout; the mobile menu is a real button that closes on `Escape`, outside click, link click, or resizing back to desktop.
5. **Turn JavaScript off and reload.** Every page is still fully readable — the menu becomes an inline link row, prices show monthly values, and nothing stays hidden. That's progressive enhancement doing its job.

<p align="center">
  <img src="screenshots/mobile-showcase.png" alt="ClinicFlow on a 390px mobile screen: hero, open navigation menu, pricing with yearly billing, and the workflow timeline" width="100%">
</p>

---

## 🔄 How it works

### The story the site tells — a patient, end to end

```mermaid
flowchart LR
    A["🚶 Patient arrives"] --> B["🗂️ Reception registers<br/>digital token issued"]
    B --> C["📺 Token on LCD<br/>queue display"]
    C --> D["🔊 Urdu voice<br/>announcement"]
    D --> E["🩺 Doctor consultation<br/>dedicated panel"]
    E --> F["💊 Digital prescription<br/>saved to history"]
```

Those six steps are the spine of the whole site: previewed on the home page, expanded into a timeline with **three role cards** (reception, doctor, admin) on [How It Works](https://abdullah-alam-dev.github.io/clinicflow-landing-page/how-it-works.html), and detailed feature-by-feature on [Features](https://abdullah-alam-dev.github.io/clinicflow-landing-page/features.html).

![Animated queue cards flipping forward beside a calendar — token T-32 now calling, T-33 up next, T-34 waiting, mirroring the hero dashboard simulation](docs/readme/queue-cards.svg)

### The site itself — deliberately boring architecture, polished surface

```mermaid
flowchart TD
    subgraph Pages["6 semantic HTML pages"]
        H[index.html] --- F[features.html] --- W[how-it-works.html]
        P[pricing.html] --- A[about.html] --- C[contact.html]
    end
    Pages --> CSS["style.css — design tokens, glassmorphism,<br/>Grid/Flexbox, clamp(), 9 keyframe animations"]
    Pages --> JS["script.js — 9 progressive-enhancement modules<br/>(menu · reveal · counters · live dashboard ·<br/>billing toggle · form validation · …)"]
    Pages --> CDN["CDN only: Google Fonts (Syne + DM Sans)<br/>+ Font Awesome 6.4.0 icons"]
    CSS --> GP["GitHub Actions → GitHub Pages"]
    JS --> GP
```

One shared header, footer and design-token system across all six pages; **zero inline `style` attributes** anywhere; no framework, no bundler, no `package.json`, nothing to install. The JavaScript is an enhancement layer, never a requirement — content renders first, behaviour layers on top.

---

![Animated stats divider with a travelling pulse — 6 pages, 3,144 hand-written lines, 5 responsive breakpoints and 9 JavaScript modules](docs/readme/stats-divider.svg)

## 🧾 The proof

### Six pages, one design system

| Page | What's on it |
|---|---|
| 🏠 [**Home**](https://abdullah-alam-dev.github.io/clinicflow-landing-page/) | Animated live-dashboard hero, specialties marquee, problem cards, animated stat counters, feature preview, 6-step flow, testimonials, CTA |
| ✨ [**Features**](https://abdullah-alam-dev.github.io/clinicflow-landing-page/features.html) | 6 detailed feature rows — digital tokens, LCD integration, Urdu voice calling, doctor panel, patient history, admin analytics — plus a 6-card "everything else" grid |
| 🔄 [**How It Works**](https://abdullah-alam-dev.github.io/clinicflow-landing-page/how-it-works.html) | Six-step workflow timeline + reception / doctor / admin role cards |
| 💸 [**Pricing**](https://abdullah-alam-dev.github.io/clinicflow-landing-page/pricing.html) | 3 plans (₨5,000 / 12,000 / 25,000 per month), monthly⇄yearly toggle with 20% saving, 5-question native `<details>` FAQ accordion |
| 🌱 [**About**](https://abdullah-alam-dev.github.io/clinicflow-landing-page/about.html) | Mission, story, why it was built, benefits, values |
| ✉️ [**Contact**](https://abdullah-alam-dev.github.io/clinicflow-landing-page/contact.html) | Fully validated demo-request form, contact details, office hours |

### Interactions, all hand-rolled in `script.js` (476 lines, 9 modules)

| Interaction | How it actually works |
|---|---|
| 🎟️ **Live dashboard** | `setInterval` tick every 3,800 ms: token increments and flashes, room/name rotate from built-in lists, waiting count random-walks within 6–15, queue re-renders; pauses when the tab is hidden |
| 💸 **Billing toggle** | Reads `data-monthly` / `data-yearly` per plan, animates the amounts, rewrites each note with the annual total + saving, updates `aria-pressed` and a live region |
| ✅ **Form validation** | 6 fields, per-field rules — including Pakistani phone formats (`0300 1234567`, `+92 …`, `0092 …`), a 20–1,000-character message rule with live counter, `aria-invalid` + `aria-describedby` errors, loading → success → toast flow |
| 🌊 **Scroll experience** | `IntersectionObserver` reveal animations, `requestAnimationFrame` stat counters, shrinking header, back-to-top button, active-nav highlighting |
| 📱 **Mobile menu** | Real `<button>` with `aria-expanded`/`aria-controls`; closes on `Escape` (focus returns to the button), link click, outside click, and desktop resize |
| 🎨 **Design system** | CSS custom properties (navy `#0A1628`, teal `#00C9B1`), glassmorphism cards with `backdrop-filter`, Syne headings + DM Sans body, 9 `@keyframes` animations, print styles |

### SEO & sharing, on every page

Unique `<title>` and meta description · Open Graph + Twitter cards with a real **1200×630** preview image (`screenshots/og-image.png`) · canonical URLs · `theme-color` · inline SVG favicon (no extra request).

![Features page](screenshots/desktop-features.png)

| Pricing — yearly billing, 20% saved | Contact form — inline validation |
|---|---|
| ![Pricing page with yearly billing selected](screenshots/desktop-pricing.png) | ![Contact form showing per-field error messages](screenshots/desktop-contact-validation.png) |

---

## ♿ Accessibility, built in — not bolted on

- **Semantic landmarks** (`header`, `nav`, `main`, `footer`, `aside`), exactly **one `<h1>` per page**, and a skip-to-content link on all six pages.
- **Visible `:focus-visible` styles** everywhere; decorative icons hidden with `aria-hidden`; screen-reader text for "not included" plan features and star ratings.
- **Reduced motion respected:** with `prefers-reduced-motion`, animations, the marquee, counters and the live dashboard all switch off and content appears immediately — in both CSS and JS.
- **Progressive enhancement:** no-JS visitors still get a complete, readable site (see step 5 above).
- Text colours were chosen with WCAG AA contrast in mind on the dark background *(design intent — no formal audit record exists in this repo, so no compliance badge is claimed)*.

---

## ⚡ Quickstart

No install. No build. Clone and open:

```bash
git clone https://github.com/abdullah-alam-dev/clinicflow-landing-page.git
cd clinicflow-landing-page

# Option A — just open index.html in your browser (all links are relative)
# Option B — serve it locally:
python -m http.server 8000   # then visit http://localhost:8000
```

**Deployment:** every push to `main` runs `.github/workflows/deploy.yml`, which publishes the repo to GitHub Pages via GitHub Actions. On a fork, enable it under **Settings → Pages → Build and deployment → Source → GitHub Actions**.

---

## 🗺️ Repo map

```
clinicflow-landing-page/
├── index.html            # Home: hero + live dashboard, stats, features, steps, testimonials
├── features.html         # 6 feature rows + "everything else" grid
├── how-it-works.html     # 6-step workflow timeline + 3 role cards
├── pricing.html          # 3 plans, monthly/yearly toggle, FAQ accordion
├── about.html            # Mission, story, values
├── contact.html          # Validated demo-request form + contact details
├── style.css             # 1,158 lines — tokens, components, responsive + reduced-motion
├── script.js             # 476 lines — 9 progressive-enhancement modules
├── screenshots/          # 5 site screenshots + 1200×630 Open Graph image
├── .github/workflows/
│   └── deploy.yml        # GitHub Pages deployment on push to main
└── LICENSE               # MIT
```

**Stack at a glance:** semantic HTML5 · hand-written CSS (custom properties, Grid, Flexbox, `clamp()`, `backdrop-filter`) · vanilla JS (`IntersectionObserver`, `matchMedia`, `requestAnimationFrame`) · Font Awesome 6.4.0 + Google Fonts via CDN · GitHub Pages.

---

## ⚠️ Honest limitations

- **ClinicFlow the product doesn't exist (yet).** This is a concept marketing site — there is no real token system, LCD integration, voice caller, doctor panel or prescription store behind it. The hero dashboard is a simulation with built-in names.
- **The contact form has no backend.** Validation, loading state and the success message all run in the browser; nothing is sent or stored. Production would need an API or form service.
- **Stats and testimonials are illustrative placeholders**, labelled as such on the pages themselves — not customer results.
- **Two CDN dependencies:** fonts and icons load from Google Fonts / cdnjs, so offline the site falls back to system fonts and missing icons (content and layout survive).
- **No automated tests** in the repo — quality here is hand-verified markup, CSS and JS, and that's stated plainly rather than dressed up.

---

## 🛣️ Roadmap

*Wishlist, not promises — in the order they'd earn their keep:*

- [ ] Wire the contact form to a real endpoint (form service or a small API) with spam protection
- [ ] Urdu/English language toggle, honouring the product's Urdu-first pitch
- [ ] A working queue prototype behind the hero dashboard — real tokens, real state
- [ ] Automated checks in CI (HTML validation, link checking, Lighthouse budget)
- [ ] Self-host fonts/icons to drop the CDN dependency entirely

---

## 🎓 Built for SMIT

Built as an assignment for the **Saylani Mass IT Training (SMIT)** program, then extended into a portfolio project with accessibility, progressive enhancement and the interactive layer described above.

**Author:** Abdullah Alam — [github.com/abdullah-alam-dev](https://github.com/abdullah-alam-dev)

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

### 🏥 *Smarter clinics start here — and so does proof that vanilla web tech, crafted carefully, still feels like magic.*

**[▶ Open the live site](https://abdullah-alam-dev.github.io/clinicflow-landing-page/)** · [⭐ Star the repo](https://github.com/abdullah-alam-dev/clinicflow-landing-page)

</div>

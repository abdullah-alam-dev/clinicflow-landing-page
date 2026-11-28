# ClinicFlow: Clinic Management SaaS Landing Page

> A responsive, accessible, multi-page marketing site for **ClinicFlow**, a fictional clinic management system that replaces chaotic waiting rooms with digital tokens, LCD queue displays, Urdu voice announcements and digital prescriptions.

**Live demo:** https://abdullah-alam-dev.github.io/clinicflow-landing-page/

![ClinicFlow home page hero on desktop](screenshots/desktop-hero.png)

<p align="center">
  <img src="screenshots/mobile-showcase.png" alt="ClinicFlow on a 390px mobile screen: hero, open navigation menu, pricing with yearly billing, and the workflow timeline" width="100%">
</p>

## Highlights

- **Six pages, one design system:** Home, Features, How It Works, Pricing, About and Contact share the same header, footer and CSS tokens (dark navy `#0A1628`, teal `#00C9B1`, glassmorphism cards, Syne + DM Sans type).
- **Animated "live" dashboard:** the hero mockup calls the next token every few seconds, updates the queue and pulses the speaker icon, written in plain JavaScript.
- **Pricing billing toggle:** a monthly/yearly segmented control with a sliding indicator and a "Save 20%" badge. It recalculates every plan, shows the annual total and saving, and announces the change to screen readers.
- **Real client-side form validation:** inline, per-field error messages (`aria-invalid` and `aria-describedby`), Pakistani phone-number validation, a live character counter, a loading state, a success panel and a toast notification.
- **Scroll experience:** IntersectionObserver reveal animations, animated stat counters, a header that shrinks once you scroll, and a back-to-top button.
- **Accessible mobile menu:** a real `<button>` with `aria-expanded`/`aria-controls`. It closes on Escape (focus returns to the button), on link click, on outside click and when resizing to desktop.
- **Extra sections:** a specialties marquee, a stats band, testimonials, a native `<details>` FAQ accordion, CTA banners, role cards, a workflow timeline and office hours.

## Accessibility & quality

- Semantic landmarks (`header`, `nav`, `main`, `footer`, `aside`), one `h1` per page, and a skip-to-content link.
- Visible `:focus-visible` styles everywhere, decorative icons hidden with `aria-hidden`, and screen-reader text for "not included" plan features and star ratings.
- Text colours chosen for WCAG AA contrast on the dark background.
- `prefers-reduced-motion` support: animations, the marquee, counters and the live demo are disabled and all content is shown immediately.
- **Progressive enhancement:** with JavaScript turned off, every page is still fully readable. The menu falls back to an inline link row, prices show monthly values, and nothing stays hidden.
- No inline `style` attributes. All presentation lives in `style.css`.

## SEO & sharing

- A unique `<title>` and meta description on every page.
- Open Graph and Twitter card tags with a 1200×630 preview image (`screenshots/og-image.png`).
- Canonical URLs, `theme-color`, and an inline SVG favicon (no extra request).

## Tech stack

| Layer      | Choice                                                                   |
| ---------- | ------------------------------------------------------------------------ |
| Markup     | Semantic HTML5                                                           |
| Styling    | Hand-written CSS (custom properties, Grid, Flexbox, `clamp()`, `backdrop-filter`) |
| Behaviour  | Vanilla JavaScript (IntersectionObserver, `matchMedia`, `requestAnimationFrame`) |
| Icons/Fonts| Font Awesome 6 and Google Fonts (Syne, DM Sans) via CDN                  |
| Hosting    | GitHub Pages, deployed with GitHub Actions                               |

There is no framework, no build step and no dependencies to install.

## Project structure

```
clinicflow-landing-page/
├── index.html              # Home: hero + live dashboard, stats, features, steps, testimonials
├── features.html           # Detailed feature rows + "everything else" grid
├── how-it-works.html       # Six-step workflow timeline + role cards
├── pricing.html            # Plans, monthly/yearly toggle, FAQ accordion
├── about.html              # Mission, story, values
├── contact.html            # Validated demo-request form + contact details
├── style.css               # Design tokens, components, responsive + reduced-motion rules
├── script.js               # Progressive enhancement (menu, reveal, counters, pricing, form)
├── screenshots/            # README images + Open Graph preview
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages deployment
└── LICENSE
```

## Run locally

Clone the repo and open `index.html` in your browser. All links are relative, so it works straight from the file system.

```bash
git clone https://github.com/abdullah-alam-dev/clinicflow-landing-page.git
cd clinicflow-landing-page
# then double-click index.html, or serve it:
python -m http.server 8000   # visit http://localhost:8000
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which uploads the repository as a Pages artifact and publishes it to GitHub Pages. To enable it on a fork, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

## Notes

- **The contact form has no backend.** Validation, the loading state and the success message all run in the browser, and no data is sent or stored anywhere. In production you would connect it to an API or a form service.
- ClinicFlow is a **concept product**. The testimonials, statistics, people and clinic names are illustrative placeholders, and the site labels them that way.

## More screenshots

| Pricing (yearly billing)                          | Contact form validation                                         |
| ------------------------------------------------- | --------------------------------------------------------------- |
| ![Pricing page](screenshots/desktop-pricing.png)  | ![Contact form errors](screenshots/desktop-contact-validation.png) |

![Features page](screenshots/desktop-features.png)

## Built for SMIT

I built this as an assignment for the **Saylani Mass IT Training (SMIT)** program, then extended it into a portfolio project with accessibility, progressive enhancement and interactive features.

## Author

**Abdullah Alam**: [github.com/abdullah-alam-dev](https://github.com/abdullah-alam-dev)

## License

Released under the [MIT License](LICENSE).

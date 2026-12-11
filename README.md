# MONU Website

The marketing and compliance site for **MONU** — a calm iOS planner where your
daily tasks and habits connect to who you're becoming.

Live at **[monu-planner.com](https://monu-planner.com)** · App Store listing:
[MONU Planner](https://apps.apple.com/us/app/monu-planner/id6749670778)

---

## Overview

A static, dependency-free site that:

- Introduces MONU 2.0 and its four-tab experience
- Shows the real app through live screenshots (hero + gallery)
- Provides the Privacy Policy and Terms required for App Store and Google OAuth
- Loads fast and works on any device, with content visible even without JS

---

## File structure

```
monu-website/
├── index.html          # Landing page
├── privacy.html        # Privacy policy (OAuth / App Store)
├── terms.html          # Terms of service
├── style.css           # Stylesheet (design tokens at the top)
├── script.js           # Progressive enhancement only
├── screenshots/        # Real app screenshots used on the page
│   ├── today.png       # from the app's AppStore/raw captures, 660px wide
│   ├── week.png
│   ├── month.png
│   ├── vision.png
│   └── review.png
├── CNAME               # Custom domain for GitHub Pages
└── README.md
```

---

## Design

The site mirrors the MONU 2.0 app's design language:

- **Type** — Newsreader (serif headings) + Hanken Grotesk (sans), the same
  pairing the app uses
- **Palette** — warm paper (`#F6F2E9`) and ink (`#241F18`) with a pastel
  accent; all defined as CSS variables at the top of `style.css`
- **Motion** — a soft drifting gradient in the hero and gentle reveal-on-scroll,
  kept as enhancement so nothing is hidden if JavaScript fails
- **Screenshots** — captured from the real app; to refresh them, replace the
  files in `screenshots/` (kept small for web)

---

## Deployment (GitHub Pages + custom domain)

The site deploys automatically on push to `main`:

1. Push to `main` on this repo.
2. In **Settings → Pages**, set the source to the `main` branch (root).
3. The `CNAME` file points the site at `monu-planner.com`.
4. At the domain registrar, DNS must point to GitHub Pages:
   - Four `A` records → `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`
   - or a `CNAME` for `www` → `ashwannasleep.github.io`
5. Enable **Enforce HTTPS** in Settings → Pages once the domain verifies.

---

## Maintenance

- **Copy / features** — edit `index.html`
- **Colors / spacing** — edit the CSS variables at the top of `style.css`
- **Screenshots** — replace files in `screenshots/` (same filenames)
- **Contact form** — `index.html` uses Formspree; replace the placeholder
  `your-form-id` in the form `action` with your real form ID before launch

---

## Compliance URLs

- Home: `https://monu-planner.com/`
- Privacy: `https://monu-planner.com/privacy.html`
- Terms: `https://monu-planner.com/terms.html`

---

## Support

- Email: contactmonuplanner@gmail.com
- Web: https://monu-planner.com

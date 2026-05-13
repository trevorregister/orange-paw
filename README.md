# Orange Paw Web Services

Marketing website for Orange Paw Web Services, built with [Astro](https://astro.build), Tailwind CSS, and TypeScript.

## Local development

```sh
# Install dependencies
npm install

# Start dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

Requires Node 22 (see `.nvmrc`). Use `nvm use` if you have nvm installed.

## Project structure

```
src/
  components/     Shared UI components
  layouts/        Layout.astro — base HTML shell used by all pages
  pages/          One .astro file per route
  styles/         global.css — Tailwind imports + CSS custom properties
public/           Static assets (favicon, robots.txt)
render.yaml       Render static site config
```

## Deployment (Render)

The `render.yaml` configures a static site service on [Render](https://render.com).

1. Push this repo to GitHub/GitLab.
2. In Render, create a new **Static Site** and connect the repo — it will auto-detect `render.yaml`.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`

Render will deploy automatically on every push to the default branch.

## TODO checklist

Before going live, complete these placeholders:

- [ ] **Formspree endpoint** — in `src/components/ContactForm.astro`, replace `REPLACE_ME` in the form `action` URL with your actual Formspree form ID. Sign up at https://formspree.io.
- [ ] **Site URL** — in `astro.config.mjs`, replace `https://orangepaw.dev` with your actual domain.
- [ ] **Site URL (layout)** — same placeholder also appears in `src/layouts/Layout.astro` (`siteUrl`).
- [ ] **Real portfolio entries** — in `src/pages/work.astro` and `src/pages/index.astro`, replace the three placeholder project cards with real project data.
- [ ] **Founder bio** — in `src/pages/about.astro`, fill in the founder bio section (marked with a TODO comment).
- [ ] **OG image** — add a `public/og-default.png` (1200×630) for Open Graph / social sharing previews.
- [ ] **Favicon.ico** — replace the default `public/favicon.ico` with one generated from your SVG paw mark.
- [ ] **Privacy / legal** — consider adding a Privacy Policy page if you're collecting form data.

# Jimboy Macalinao — Portfolio

Personal portfolio designed as a modern bento dashboard: fixed sidebar navigation,
spacious hero, and a responsive bento-grid of content cards.

**Stack:** React 18 + Vite 5 (plain JSX, no extra runtime dependencies)
**Styling:** Hand-rolled CSS design system in `src/index.css` (light + dark themes)
**Routing:** Lightweight history-based router (`src/lib/router.jsx`) — pages: `/` (Home dashboard), `/projects`, `/skills`, `/about`, `/education`, `/contact`
**Deployment:** GitHub Pages via `.github/workflows/deploy.yml` (serves the `develop` branch, `base: /portfolio/`; `scripts/postbuild.mjs` copies `index.html` → `404.html` so deep links and refreshes work)

## Structure

```
src/
├── App.jsx                 # App shell: router, sidebar, page switch, global widgets
├── pages/
│   ├── Home.jsx            # Dashboard overview — compact teaser cards linking to pages
│   ├── ProjectsPage.jsx    # Complete project gallery (full case studies)
│   ├── SkillsPage.jsx      # Skills by domain + complete toolset index
│   ├── AboutPage.jsx       # Story, quick facts, core focus pillars, experience
│   └── EducationPage.jsx   # Academic profile, key facts, on-the-job training
├── data/
│   └── portfolio.js        # All portfolio content (edit here — no hardcoded copy)
├── lib/
│   ├── router.jsx          # Minimal history router (BASE_URL-aware) + Link
│   └── storage.js          # Safe localStorage wrapper (theme persistence)
└── components/
    ├── Sidebar.jsx         # Fixed desktop sidebar + mobile top bar & drawer
    ├── PageHeader.jsx      # Shared header for the dedicated pages
    ├── ProjectCard.jsx     # Project case-study card + SVG diagrams
    ├── Hero.jsx            # Headline, intro, contact CTA, at-a-glance stats
    ├── ToolsStrip.jsx      # Scrolling "tools I work with" strip
    ├── Projects.jsx        # Home teaser → /projects
    ├── About.jsx           # Home teaser → /about
    ├── Skills.jsx          # Home teaser → /skills
    ├── Education.jsx       # Home teaser → /education
    ├── Experience.jsx      # Home teaser → /about#experience
    ├── Contact.jsx         # Home contact strip (channels, socials, CTA)
    ├── BentoCard.jsx       # Shared bento card shell
    ├── Counter.jsx         # Animated count-up stat numbers
    ├── Marquee.jsx         # Infinite marquee strip
    ├── Reveal.jsx          # Scroll-reveal wrapper
    ├── Icons.jsx           # Brand + UI + navigation icon set
    └── Footer.jsx          # Page footer
```

## Editing content

All text, links, projects, skills, and experience live in `src/data/portfolio.js`.
Update that file to change the site — components render straight from it.

## Résumé (Download CV)

There is currently **no résumé PDF in this repository**, so the homepage does not
render a Download CV button (no placeholder/broken links). To enable it:

1. Add the PDF as `public/Jimboy-Macalinao-CV.pdf`.
2. Set `resumeUrl` in `src/data/portfolio.js` to `"/Jimboy-Macalinao-CV.pdf"`.

The button then appears next to “Contact Me” / “View Projects” in the hero,
using the existing button styles.

## Project screenshots

The Inventory Management System card uses an authentic screenshot of the deployed
app dashboard (`src/assets/inventory-dashboard.jpg`), cropped from the responsive
audit images in the frontend repository
(`macalinaojhim-cmyk/inventory`, `client/docs/responsive/`). The EOQ/ROP
mathematical illustration remains in the detailed case study as a supporting visual.

## Development

```bash
npm ci
npm run dev      # local dev server
npm run build    # production build (outputs dist/)
npm run preview  # preview the production build
```

## Deploying

**GitHub Pages (current):** push to `develop` — the Actions workflow builds and deploys automatically under `/portfolio/` (builds running inside GitHub Actions use the repo sub-path; `dist/404.html` provides the SPA fallback via `scripts/postbuild.mjs`).

**Vercel (or any root-domain host):** import the repository — zero configuration needed.
- Framework preset: **Vite** (auto-detected) · Build command: `npm run build` · Output: `dist`
- The build uses base `/` outside GitHub Actions, so assets load from the domain root
- `vercel.json` rewrites all routes to `index.html` so deep links like `/projects` work on refresh and direct URL access
- Both platforms work side by side from the same codebase

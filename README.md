# Jimboy Macalinao — Portfolio

Personal portfolio designed as a modern bento dashboard: fixed sidebar navigation,
spacious hero, and a responsive bento-grid of content cards.

**Stack:** React 18 + Vite 5 (plain JSX, no extra runtime dependencies)
**Styling:** Hand-rolled CSS design system in `src/index.css` (light + dark themes)
**Routing:** Lightweight history-based router (`src/lib/router.jsx`) — pages: `/` (Home dashboard) and `/projects` (full project gallery)
**Deployment:** GitHub Pages via `.github/workflows/deploy.yml` (serves the `develop` branch, `base: /portfolio/`; `scripts/postbuild.mjs` copies `index.html` → `404.html` so deep links and refreshes work)

## Structure

```
src/
├── App.jsx                 # App shell: router, sidebar, page switch, global widgets
├── pages/
│   ├── Home.jsx            # Dashboard overview (hero, tools strip, bento grid)
│   └── ProjectsPage.jsx    # Complete project gallery
├── data/
│   └── portfolio.js        # All portfolio content (edit here — no hardcoded copy)
├── lib/
│   ├── router.jsx          # Minimal history router (BASE_URL-aware) + Link
│   └── storage.js          # Safe localStorage wrapper (theme persistence)
└── components/
    ├── Sidebar.jsx         # Fixed desktop sidebar + mobile top bar & drawer
    ├── Hero.jsx            # Headline, intro, contact CTA, at-a-glance stats
    ├── ToolsStrip.jsx      # Scrolling "tools I work with" strip
    ├── Projects.jsx        # Project cards (featured overview / full case studies)
    ├── About.jsx           # About card
    ├── Skills.jsx          # Technical skills card (grouped chips)
    ├── Education.jsx       # Education card
    ├── Experience.jsx      # Experience card
    ├── Contact.jsx         # Contact card (email, phone, socials, CTA)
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

## Development

```bash
npm ci
npm run dev      # local dev server
npm run build    # production build (outputs dist/)
npm run preview  # preview the production build
```

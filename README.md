# Jimboy Macalinao — Portfolio

Personal portfolio designed as a modern bento dashboard: fixed sidebar navigation,
spacious hero, and a responsive bento-grid of content cards.

**Stack:** React 18 + Vite 5 (plain JSX, no extra runtime dependencies)
**Styling:** Hand-rolled CSS design system in `src/index.css` (light + dark themes)
**Deployment:** GitHub Pages via `.github/workflows/deploy.yml` (serves the `develop` branch, `base: /portfolio/`)

## Structure

```
src/
├── App.jsx                 # App shell: sidebar + main content + global widgets
├── data/
│   └── portfolio.js        # All portfolio content (edit here — no hardcoded copy)
├── lib/storage.js          # Safe localStorage wrapper (theme persistence)
└── components/
    ├── Sidebar.jsx         # Fixed desktop sidebar + mobile top bar & drawer
    ├── Hero.jsx            # Headline, intro, contact CTA, at-a-glance stats
    ├── ToolsStrip.jsx      # Scrolling "tools I work with" strip
    ├── Projects.jsx        # Project case-study cards with SVG diagrams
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

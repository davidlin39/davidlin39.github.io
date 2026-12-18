# davidlin39.github.io

Personal portfolio of David Lin — Electrical & Computer Engineering + Computer
Science at Cornell University. Built with React, TypeScript, Vite, Tailwind
CSS, Motion for React, and Lucide icons. Deployed to GitHub Pages.

## Running locally

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build at http://localhost:4173
npm run lint       # eslint
```

## Updating content

All portfolio content lives in `src/data/` — you never need to touch the
components to update the site.

| File                    | What it controls                                                        |
| ----------------------- | ----------------------------------------------------------------------- |
| `src/data/profile.ts`   | Name, subtitle, intro, portrait, and links (GitHub/LinkedIn/email/resume) |
| `src/data/experience.ts`| Experience timeline                                                     |
| `src/data/projects.ts`  | Project cards, filters, and case-study pages                            |

### Remaining placeholders

- **LinkedIn** — set `links.linkedin` in `profile.ts` (left as `null` to stay hidden until set).
- **Project images** — Pico de Gallo uses real photos and drawings; other project covers in `public/images/projects/` are generated placeholders that can be swapped with real screenshots/photos.
- **Case studies** — optional sections (`architecture`, `contributions`, `challenges`, `gallery`) left `undefined` simply don't render.

### Projects

Each project has a `slug`; its case study lives at `/#/project/<slug>`.
`categories` can include `'software'` and/or `'hardware'` and drives the
gallery filters. Set `team: true` (plus `teamNote`) for team projects.

### Routing

Hash-based routing (`#/project/<slug>`) is used intentionally — it needs no
server rewrites, so case-study pages survive refresh on GitHub Pages.

## Deployment

`.github/workflows/deploy.yml` builds the site on every push to `main` and
deploys it with `actions/deploy-pages`. Repo Settings → Pages → Source should
be set to **GitHub Actions** (the workflow does the rest). The site serves
from the domain root, so `base` is `/` in `vite.config.ts`.

## Project structure

```
src/
  data/          # content: profile, experience, projects
  components/    # Nav, Tag, Reveal, SectionHeading
  sections/      # Hero, Experience, Projects, Footer
  pages/         # ProjectCaseStudy
  hooks/         # useHashRoute, useTheme
public/
  images/        # portrait + project covers
  resume.pdf
scripts/
  gen_assets.py  # regenerates placeholder artwork
  screenshot.mjs # full-page screenshots via local Chrome (puppeteer-core)
```

## Design

Warm off-white `#FAF9F6`, near-black `#181818`, muted Cornell red `#B31B1B`;
Dancing Script display headings and Inter body/UI. Light/dark modes,
reduced-motion support, responsive.

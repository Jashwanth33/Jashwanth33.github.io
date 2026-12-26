# Ponnapati Madhu Jashwanth — Portfolio

Personal portfolio site in the dark Figtree / JetBrains Mono design style
(700px container, dashed-border cards, skills marquee, education timeline).
Live at **https://jashwanth33.github.io/**.

## Run locally

```powershell
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build → dist/
npm run preview   # serve the production build
```

## Edit content

All text lives in **`src/data/portfolio.ts`** — name, bio bullets, skills,
projects, education, certifications, achievements, and contact links. Edit that
one file and the whole site updates.

## Deploy to GitHub Pages

The workflow (`.github/workflows/deploy.yml`) builds and deploys `dist/` on
every push to `master`/`main`.

One-time setup: **Repo → Settings → Pages → Source → GitHub Actions**.

The build uses `base: "./"` in `vite.config.ts`, so it works both as a project
site (`username.github.io/repo/`) and as a user site (`username.github.io/`).

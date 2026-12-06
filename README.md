# Hisham Mislhy: portfolio

A plan-board portfolio in three chapters: **builder** (IQHire), **engineer** (work and CV) and **mentor** (teaching).

Live: https://my-portfolio-theta-neon-45.vercel.app

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Change the words, links or photos

Don't edit components for content. Everything is in `content/*.json`, and the editing panel
at `/keystatic` edits it with forms. See [docs/EDITING.md](docs/EDITING.md).

## How it is built

- **Next.js (App Router) + Tailwind CSS.** Pages are prerendered, so every chapter link
  shares its own preview (`opengraph-image.tsx` in each route, drawn from the content files).
- **Theme:** notebook (light) and blackboard (dark). A small script in `app/(site)/layout.tsx`
  sets it before the first paint: saved choice first, otherwise the device setting.
- **Plan board** (`components/PlanBoard.tsx`): a 16:10 board with items placed in percentages
  so the red strings stay attached. Under 900px it becomes one red thread down the page.
- **Erase transition** (`components/EraseOverlay.tsx`): moving between chapters, a board eraser
  wipes the page and the next one writes itself in. Skipped for new-tab clicks and when the
  visitor has reduced motion turned on.
- **Editor** (`keystatic.config.ts`, `app/(admin)`): Keystatic, stored in this repo.

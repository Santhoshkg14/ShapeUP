# ShapeUP — Modern Fitness, Workouts & Nutrition Platform

A modern, dark-editorial, production-ready fitness platform built with **React 19**, **Vite**, **Tailwind CSS**, and **Lucide Icons**, hosted on GitHub Pages.

**Live Site:** [santhoshkg14.github.io/ShapeUP](https://santhoshkg14.github.io/ShapeUP/)

## What's Inside

- **Home (`/`)**: Full-bleed dark editorial hero, creator spotlight, program goal tracks, interactive community highlights, and a **100% in-browser Progress Card Studio** (upload a gym photo, apply themes/contrast, export an HD PNG poster via HTML5 `<canvas>`).
- **Workouts (`/fitness`)**: All classic ShapeUP 4-day split exercises (*Chest & Triceps*, *Lat & Biceps*, *Legs & Abs*, *Shoulders & Forearms*) upgraded with sets, reps, rest intervals, form cues, completion checkboxes, working weight logs (`kg`), a **built-in Rest Timer** with audio alert, a 7-day schedule, warm-up/cool-down guides, and a searchable Exercise Library.
- **Tools (`/tools`)**:
  - **BMI & Healthy Weight Range** (Metric/Imperial toggle, visual spectrum gauge, saved snapshot history)
  - **TDEE & Macro Calculator** (Mifflin-St Jeor formula with protein/carbs/fat visual bar)
  - **1RM Strength Estimator** (Epley formula + 60%–95% load zone table)
  - **Hydration & Recovery Logger** (personalized daily liter target + interactive glass tracker)
- **Nutrition (`/nutrition`)**: Goal-based meal templates (Fat Loss, Maintain, Lean Bulk) with **Vegetarian / Non-Vegetarian** toggle, searchable high-protein food reference, and a persistent smart grocery checklist.
- **Transform (`/transform`)**: Personal weight tracker with live SVG trend chart, goal target line, 7-day habit discipline grid, and a 12-week transformation roadmap.
- **About (`/about`) & Contact (`/contact`)**: ShapeUP story, coaching philosophy, FAQ accordion, validated inquiry form with copyable message summary, and local saved notes.
- **Member Portal (`/login`)**: Sign In, Sign Up, and Reset Password views with a live stats dashboard stored privately in browser `localStorage`.
- **Legal (`/privacy` & `/terms`)** & **404 Fallback**: Full SPA routing support on GitHub Pages via `public/404.html`.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
npm run deploy   # publishes dist/ to the gh-pages branch
```

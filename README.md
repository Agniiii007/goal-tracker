# Goal Tracker — ₹10L in 100 Days

A premium, glassmorphic income-goal dashboard. React + Vite + TypeScript + Tailwind + Framer Motion + Recharts + Zustand. All data is stored locally in the browser (no backend, no login).

## What's included

- Goal progress bar with animated counters
- Daily income entry + history (with delete)
- Auto-calculated daily target based on days remaining
- Streak counter, weekly bar chart (avg / best / worst day)
- Revenue-by-source pie chart, biggest client card
- Pace projection ("on track" / "behind, need ₹X/day")
- Achievement unlocks with confetti, 100-day heatmap calendar
- Daily checklist with completion %, quote-of-the-day
- Dark mode, CSV export, JSON backup/restore, reset
- Installable PWA with offline support

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
cd goal-tracker
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

To create a production build and preview it:

```bash
npm run build
npm run preview
```

## 2. Customize before deploying

- **Goal amount / challenge length**: edit the defaults in `src/store/useStore.ts` (`goal: 1000000`, `totalDays: 100`), or wire up a settings UI later.
- **Colors**: the coral palette lives in `tailwind.config.js` under `theme.extend.colors.coral`.
- **Checklist tasks**: `DEFAULT_CHECKLIST_TASKS` in `src/store/useStore.ts`.
- **Motivation quotes**: the `QUOTES` array in `src/lib/calc.ts`.
- **App icons**: replace `public/favicon.svg`, `public/pwa-192.png`, `public/pwa-512.png` with your own branding.

## 3. Deploy — Vercel (recommended, this project is pre-configured for it)

**Option A — no Git, straight from your machine (fastest):**

```bash
npm install -g vercel
cd goal-tracker
vercel
```

Answer the prompts (link to a new project, keep defaults — it auto-detects Vite from `vercel.json`). Then run `vercel --prod` to push it live.

**Option B — via GitHub (recommended for ongoing updates):**

1. Create a new repo on GitHub.
2. From the `goal-tracker` folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new), import the repo, keep the default build settings (`npm run build`, output `dist` — already set in `vercel.json`), and click **Deploy**.
4. Every future `git push` to `main` auto-deploys.

Your app will be live at `https://<project-name>.vercel.app`, with an option to attach a custom domain from the Vercel dashboard (Settings → Domains).

## 4. Alternative hosts

Since this is a static build (`npm run build` → `dist/`), it deploys the same way anywhere that serves static files:

- **Netlify**: `npm install -g netlify-cli && netlify deploy --prod` (build command `npm run build`, publish directory `dist`).
- **Cloudflare Pages**: connect the repo, build command `npm run build`, output directory `dist`.
- **GitHub Pages**: run `npm run build`, then push the contents of `dist/` to a `gh-pages` branch (e.g. via the `gh-pages` npm package). You'll also need to set `base` in `vite.config.ts` to `/<repo-name>/`.

## 5. Notes on data

All income entries, checklist state, and settings are stored in `localStorage` on the device the app is used on — there's no server and nothing syncs across devices. Use **Backup** (in the Data card) regularly, and **Restore** on a new device if you want to carry history over. If you later want real multi-device sync, the natural next step is adding a small backend (e.g. Supabase or a lightweight Express API) behind the same `useStore` interface — happy to help wire that up when you're ready.

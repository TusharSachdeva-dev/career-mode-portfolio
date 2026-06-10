# ⚽ Tushar Sachdeva — Career Mode Portfolio

A football career-mode themed developer portfolio built with **React + TypeScript + Vite**.

## Features
- 🃏 FC-style player card hero with attribute ratings
- 🤍💚🩷 **Kit switcher** — cycles Home (white/navy/gold) → Away (dark green/gold) → Third (pink), persisted across visits
- 📊 Typed data model (`src/data/career.ts`) — all content separated from components
- 🪝 Custom hooks: `useReveal` (scroll animations), `useCountUp` (stat counters), `useKit` (theming)
- ♿ Respects `prefers-reduced-motion`, fully responsive

## Run locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm run build
```
Output goes to `dist/`. Deploys out of the box on Vercel / Netlify (auto-detected as Vite).

## Customize
- All content lives in `src/data/career.ts` — edit text, ratings, projects there
- Add your photo: drop `tushar.jpg` into `public/` and set `photoSrc: '/tushar.jpg'` in the card data
- Add your CV: drop the PDF into `public/` (filename must match `cvUrl` in the data file)

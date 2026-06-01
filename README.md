# WhatsApp AI 溝通轉接平台 — Landing Page

A static marketing landing page built with **React + Vite + Tailwind CSS**.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build      # outputs to ./dist
npm run preview    # preview the production build locally
```

## Deploy to Vercel

This repo includes a `vercel.json` and is auto-detected as a Vite project.

- **CLI:** `npm i -g vercel && vercel` (then `vercel --prod`)
- **Dashboard:** Import the repo at https://vercel.com/new — build command `npm run build`, output dir `dist`.

## Notes

- All images are stored locally under `public/images/` — no external CDN dependency.
- This project was migrated off Base44; all Base44 SDK, auth scaffolding, and CDN references have been removed.

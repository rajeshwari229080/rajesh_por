# E-CORE Deployment Guide

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

## Deploying to Vercel

1. Connect `https://github.com/rajeshwari229080/rajesh_por` in Vercel.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`

## Deploying to GitHub Pages

1. Set `base: '/rajesh_por/'` in `vite.config.ts` if serving from `https://rajeshwari229080.github.io/rajesh_por/`.
2. Build `dist/` with `npm run build` and publish `dist/` via `gh-pages` or GitHub Actions.

## Contact Form Endpoint (Optional)

Set `VITE_CONTACT_ENDPOINT` (e.g. a Formspree or Web3Forms URL) in `.env.local` or your hosting provider's environment variables. When unset, the form validates inputs and opens the user's email client targeting `susilaravi2203@gmail.com`.

# Cultreboat

A responsive Cultreboat storefront prototype built with Next.js App Router, React, Tailwind CSS, and Framer Motion.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Pages

- `/` — Home and the animated product reel
- `/collections` — Searchable, filterable collection
- `/products/[slug]` — Product details
- `/about` — Brand story and featured pieces
- `/journal` — Editorial stories
- `/contact` — Contact form prototype

## Netlify

The repository includes `netlify.toml` with the Next.js build command and Node.js version. Netlify supports the Next.js App Router through its Next.js adapter.

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Keep the build command as `npm run build`; Netlify detects the Next.js framework and configures its runtime.
4. Deploy the site and check the deploy log for the generated site URL.

No environment variables are required for the current frontend prototype.

## Prototype notes

- The home product reel rotates through products already in the project catalog; it does not depend on third-party stock video.
- Cart contents and checkout are frontend-only. The UPI QR is deliberately marked as a non-payment demo; no order or payment is processed.
- Product imagery and copy are demo content and should be replaced with approved Cultreboat assets before production use.

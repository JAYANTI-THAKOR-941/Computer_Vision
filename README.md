# Computer Vision

Corporate technology website starter built with React and Vite. The visual direction is inspired by CareerHub: lime green, forest green, white and clean corporate typography.

## Requirements

- Node.js 22.12+ (or Node.js 24 LTS)
- npm

## Getting started

```bash
git clone https://github.com/JAYANTI-THAKOR-941/Computer_Vision.git
cd Computer_Vision
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Scripts

- `npm run dev` — local development
- `npm run build` — production build in `dist/`
- `npm run preview` — preview production build

## Structure

- `src/components/` — shared header, footer and brand components
- `src/layouts/` — common page layout
- `src/pages/` — page components
- `src/data/` — navigation, brand and sample content
- `src/styles/` — global design tokens and responsive styles
- `public/` — static assets and favicon

## Routes

Home, About, Services, Products, Solutions, Training, Careers, Blog, Contact and a 404 page.

## Design tokens

| Token | Color |
| --- | --- |
| Primary | #95C11F |
| Secondary | #3D8659 |
| Dark green | #2D6944 |
| Light green | #CDEB9B |
| Background | #F5F7F3 |
| White | #FFFFFF |
| Black | #080808 |

Poppins and Inter are used with system font fallbacks. Styles are plain CSS, with responsive navigation and reduced-motion support.

## Deployment

For Vercel, select the Vite preset, build command `npm run build` and output directory `dist`. The included `vercel.json` handles client-side routes. Other hosts need an equivalent SPA fallback to `index.html`.

## Project status

Initial frontend foundation only. The logo, services and page copy are proposed placeholders; replace with approved company information before publishing. No backend, real enquiry submission, or authentication is implemented. No secrets should be committed. Local dependencies and lockfile are generated with `npm install`; commit the resulting lockfile for reproducible future installs.

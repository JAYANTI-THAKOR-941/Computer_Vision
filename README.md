# Computer Vision

A responsive corporate technology website built with React, Vite and React Router. Its lime-green, forest-green and white design system is inspired by CareerHub.

## Requirements

- Node.js 22.12+ (Node.js 24 LTS recommended)
- npm

## Run locally

```bash
git clone https://github.com/JAYANTI-THAKOR-941/Computer_Vision.git
cd Computer_Vision
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Commands

- `npm run dev` — development server
- `npm run build` — production bundle in `dist/`
- `npm run preview` — preview the production bundle

## Pages

| Route | Features |
| --- | --- |
| / | Three-slide hero with optional playback, focus areas, industries, insights and CTA |
| /about | Company introduction, proposed mission, vision and values |
| /services | Filterable service portfolio, process and FAQ |
| /products | Searchable and filterable product categories |
| /solutions | Industry-specific solution layouts |
| /training | Filterable proposed learning pathways and FAQ |
| /careers | Career areas and expression-of-interest link; no fabricated vacancies |
| /blog | Original technology articles with category filtering and expandable content |
| /contact | Validated local enquiry draft with copy action and topic prefilling |
| * | Custom 404 page |

## Structure

- `src/components/` — shared navigation, branding, visual components, hero slider, FAQ and filters
- `src/layouts/` — common page layout
- `src/pages/` — route components
- `src/data/site.js` — brand and navigation
- `src/data/content.js` — service, product, solution, training and blog content
- `src/styles/theme.css` — global design tokens
- `src/styles/global.css` — base styling and responsive navigation
- `src/styles/pages.css` — page layouts and interactive component styling
- `public/` — favicon and static asset folder

## Design

Primary #95C11F; secondary #3D8659; dark green #2D6944; light green #CDEB9B; background #F5F7F3. Poppins and Inter with system fallbacks. The site uses lightweight CSS technology illustrations and inline SVG icons, responsive grids, keyboard-focus styles, and reduced-motion support.

## Deployment

On Vercel, select the Vite preset, build command `npm run build`, output directory `dist`. The included `vercel.json` handles client-side routes. Other hosting platforms need an equivalent SPA fallback.

## Before publication

- Confirm the company name presentation, official logo, contact details, mission, services, product availability and training offerings.
- Replace proposed marketing copy and illustrative graphics with approved content as needed.
- Configure a real backend or approved enquiry delivery channel. The contact form currently prepares a local draft only: it does not send email, store data on a server, or submit applications.
- No actual jobs, prices, customer reviews or business claims have been fabricated.
- Install dependencies, commit the generated package lockfile, run the production build, and perform browser testing before deployment.

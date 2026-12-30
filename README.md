# Ramahlo Studio

Portfolio website for Ramahlo Studio, showcasing product, graphic, and interior design services.

The site includes:

- A responsive landing page with animated studio content
- Project browsing organized by design discipline
- An interactive quote flow for product, graphic, and interior design enquiries
- A scroll-driven Three.js material and waterjet showcase
- Local Bueno variable typography
- GSAP-powered motion and Tailwind CSS styling

## Tech stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- GSAP
- Three.js
- Zod
- Bueno variable font (`src/app/fonts/Bueno-VF.ttf`)

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── app/                 # App Router pages, layout, global styles, and local fonts
├── components/
│   ├── home/            # Landing page sections
│   ├── layout/          # Header, footer, marquee, and layout helpers
│   ├── projects/        # Project discipline tabs and project details
│   ├── quote/           # Quote questionnaire and submission flow
│   └── shared/          # Reusable service and UI components
├── data/                # Services, projects, and quote-flow definitions
└── types/               # Shared TypeScript types
```

Static assets such as portraits, logos, and project imagery are stored in `public/`.
The prepared Three.js media references and loops are stored in `public/assets/`.

## Scroll showcase

The homepage includes a scroll-driven Three.js canvas in `src/three/TileScrollRig.ts`, mounted by
`src/components/home/TileScrollShowcase.tsx`. Its sequence moves through stepped tile geometry,
hoverable finish swatches, and a CAD-to-waterjet transition.

The media assets can be regenerated from the source WhatsApp video with:

```bash
./scripts/prep-video.sh "/path/to/WhatsApp Video 2026-12-30 at 12.28.46.mp4"
```

The rig pauses its render loop and video textures outside the viewport, respects reduced-motion
preferences, and disposes its renderer, geometries, materials, and textures on unmount.

The hero video is served from the R2 CDN at
`https://media-ramahlo.njmtech.co.za/hero/hero-background.mp4`. Override it at build time with
`NEXT_PUBLIC_HERO_VIDEO_URL` if needed; `public/hero-background.mp4` remains as a local fallback
asset.

## Editing content

- Update services in `src/data/services.ts`.
- Update project names and categories in `src/data/projects.ts`.
- Update quote questions in `src/data/quote-flows.ts`.
- Update site metadata in `src/app/layout.tsx`.
- Update global colors, typography tokens, and animations in `src/app/globals.css`.

## Production checks

Before opening a pull request or deploying, run:

```bash
npm run lint
npm run build
```

## Deployment

The application can be deployed to any platform that supports Next.js. The production server is started with:

```bash
npm run start
```

If deploying as a static site, configure the Next.js output and hosting workflow for the target platform before deployment. The quote flow currently validates and completes in the browser; connecting submissions to email, a CRM, or a database can be added later.

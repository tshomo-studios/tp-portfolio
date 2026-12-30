# Ramahlo Studio

Portfolio website for Ramahlo Studio, showcasing product, graphic, and interior design services.

The site includes:

- A responsive landing page with animated studio content
- Project browsing organized by design discipline
- An interactive quote flow for product, graphic, and interior design enquiries
- Local Bueno variable typography
- GSAP-powered motion and Tailwind CSS styling

## Tech stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- GSAP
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

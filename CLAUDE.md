# CLAUDE.md

## Purpose

This document captures the **actual design-system and UI implementation rules** in this repository so an MCP-powered agent can reliably translate Figma designs into production code.

Scope: `tp-portfolio` (Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS 4).

---

## Quick integration contract (Figma → code)

- **Inputs from Figma:** page/section layout, component states, spacing, typography scale, color palette, imagery references.
- **Output in code:** React components in `src/components/**`, routed pages in `src/app/**`, and style tokens in `src/app/globals.css` + data-driven theme maps in `src/data/**`.
- **Asset path rule:** use `assetPath("/...")` or `mediaPath("/...")` from `src/lib/assets.ts`; do not hardcode CDN origins except where already intentional fallback exists.
- **Success criteria:** UI matches Figma while preserving existing architecture (App Router, Tailwind utility classes, typed data models, accessible interactions, reduced-motion handling).

---

## 1) Design System Structure — Token Definitions

### Where tokens are defined

Primary token definitions are centralized in:

- `src/app/globals.css` (CSS custom properties + Tailwind v4 `@theme inline` aliases)
- `src/data/services.ts` (service color pairs used by cards and quote flow)
- `src/components/projects/ProjectTabs.tsx` (discipline panel theme map)

### Token format/structure

#### Global CSS variables + Tailwind theme aliasing

```css
/* src/app/globals.css */
:root {
  --background: #0a0a0a;
  --foreground: #ededed;
  --header-h: 6.25rem;
  --logo-invert: 1;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-display: "Bueno", sans-serif;
  --color-accent: #c7ff4a;
}
```

#### Feature-level typed color maps (TypeScript)

```ts
/* src/data/services.ts */
export const serviceColors: Record<Discipline, CardColors> = {
  product: { bg: "#ffffff", fg: "#131314" },
  graphic: { bg: "#024bb9", fg: "#bdf059" },
  interior: { bg: "#bdf059", fg: "#131314" },
};
```

```ts
/* src/components/projects/ProjectTabs.tsx */
const themes: Record<Discipline, PanelTheme> = {
  interior: { bg: "#ebebea", fg: "#131314", accent: "#131314" },
  product: { bg: "#024bb9", fg: "#ffffff", accent: "#bdf059" },
  graphic: { bg: "#bdf059", fg: "#131314", accent: "#131314" },
};
```

### Token transformation systems

- No standalone token pipeline (no Style Dictionary / design-token build step found).
- Transformation is done at runtime via:
  - CSS variable indirection (`--background` → `--color-background`)
  - Tailwind utility usage with custom properties (`bg-(--panel-bg)`, `text-(--panel-fg)`)
  - Inline CSS custom properties set from typed TS objects.

**Rule for MCP integration:** when importing new Figma tokens, add them first to `globals.css` (global primitives), then expose per-feature semantic maps in `src/data/**` or local typed maps where behavior is discipline-specific.

---

## 2) Component Library

### Where UI components are defined

- `src/components/home/**` — landing-page sections (`Hero`, `About`, `Services`, etc.)
- `src/components/layout/**` — global shell (`Header`, `Footer`, `Marquee`, etc.)
- `src/components/projects/**` — projects tab/panel UI
- `src/components/quote/**` — quote flow steps/progress/summary
- `src/components/shared/**` — reusable pieces (`ServiceCube`, `ServiceCubeRow`)

### Component architecture

Pattern in use:

- **Route-level composition** in `src/app/**/page.tsx`
- **Presentational + interactive split:** server components by default; add `"use client"` for state, effects, animation, or browser APIs
- **Data-driven rendering:** content/config in `src/data/**`, UI renders from typed definitions
- **Shared types:** `src/types/index.ts`

Example route composition:

```tsx
/* src/app/page.tsx */
export default function HomePage() {
  return (
    <>
      <TileScrollShowcase after={<><AboutHeadline /><About /></>}>
        <Hero />
      </TileScrollShowcase>
      <Services />
    </>
  );
}
```

Example data-driven UI behavior:

```tsx
/* src/components/quote/StepRenderer.tsx */
switch (question.type) {
  case "single":
  case "multi":
  case "range":
  case "date":
  default:
}
```

### Documentation/Storybook

- No Storybook or component-doc tooling files detected (`.storybook`, `*.stories.*` absent).
- Component usage is documented inline with comments and by route composition.

**Rule for MCP integration:** preserve this data-driven approach; prefer adding/expanding typed config in `src/data/**` over hardcoding variants in JSX.

---

## 3) Frameworks & Libraries

### UI frameworks

- React 19 (`react`, `react-dom`)
- Next.js 16 App Router (`src/app/**`)
- TypeScript strict mode (`tsconfig.json`)

### Styling libraries/frameworks

- Tailwind CSS 4 via `@import "tailwindcss"` in `globals.css`
- Tailwind v4 `@theme inline` token declarations
- Utility-class styling directly in `className`
- CSS custom properties for dynamic theming

### Animation/graphics libs

- GSAP + `@gsap/react` for 2D interactions (`ServiceCube`)
- Three.js for scroll-driven 3D showcase (`src/three/TileScrollRig.ts`)

### Build system/bundler

- Next.js build pipeline (`next dev`, `next build`, `next start`)
- Turbopack CSS loader configured in `next.config.ts`
- Static export enabled: `output: "export"`

```ts
/* next.config.ts */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true, remotePatterns: [{ protocol: "https", hostname: "media-ramahlo.njmtech.co.za" }] },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};
```

---

## 4) Asset Management

### How assets are stored/referenced

- Asset URLs are centralized in `src/lib/assets.ts`:
  - `assetPath(path)` → `${CDN_BASE}/site${path}`
  - `mediaPath(path)` → `${CDN_BASE}${path}`
- `CDN_BASE` defaults to `https://media-ramahlo.njmtech.co.za`, overridable by `NEXT_PUBLIC_ASSET_BASE_URL`.
- Components consume these helpers with `next/image` or `<video>`.

```ts
/* src/lib/assets.ts */
const CDN_BASE = process.env.NEXT_PUBLIC_ASSET_BASE_URL || "https://media-ramahlo.njmtech.co.za";
```

```tsx
/* src/components/home/Hero.tsx */
<Image src={assetPath("/hero-portrait.png")} ... />
```

```tsx
/* src/components/home/TileScrollShowcase.tsx */
const heroVideoSrc = process.env.NEXT_PUBLIC_HERO_VIDEO_URL || "https://media-ramahlo.njmtech.co.za/hero/hero-background.mp4";
```

### Asset optimization techniques

- `next/image` is used for responsive images (`sizes`, fill/object-fit patterns).
- Video/image preprocessing script exists: `scripts/prep-video.sh`
  - ffmpeg trims clips, scales, lowers fps for loops, sets H.264 + `+faststart`, extracts stills.
- Three.js render loop is optimized with visibility checks and resource disposal (`TileScrollRig.destroy()` + `disposeScene()`).

### CDN configurations

- `next.config.ts` permits remote media host via `images.remotePatterns`.
- `images.unoptimized: true` is enabled (important with static export and external CDN strategy).

**Rule for MCP integration:** any new image/video from Figma handoff should be placed on configured CDN path conventions and referenced through `assetPath` / `mediaPath` helpers.

---

## 5) Icon System

### Where icons are stored

No centralized icon package/folder was found. Icons appear in three forms:

1. **Data glyphs** in `src/data/services.ts` (`◆`, `●`, `■`)
2. **Inline SVG JSX** (e.g., arrow icon in `ServiceCube`, wave illustration in `WaveIllustration.tsx`)
3. **Raster logo asset** via `assetPath("/logo.png")` in header/footer

### How icons are imported/used

- Glyph-style icons are passed as string data (`service.icon`) and rendered in components.
- Functional/decorative icons are inlined as SVG for styling with currentColor.
- Brand/logo icon is image-based through `next/image`.

### Naming convention

- No formal global naming convention for icons exists.
- Existing pattern suggests semantic naming by usage context (`WaveIllustration`, service icon data fields).

**Rule for MCP integration:** for new UI icons from Figma, prefer inline SVG React components when style/state changes are needed; use data glyphs only for very simple symbolic badges.

---

## 6) Styling Approach

### CSS methodology

- Utility-first Tailwind classes inside JSX
- Global design primitives in `src/app/globals.css`
- CSS variables for runtime theming
- No CSS Modules / Styled Components found

### Global styles

Global stylesheet: `src/app/globals.css`

Includes:
- Font-face registration (`Bueno` from CDN)
- Root variables (background/foreground/header/layout helpers)
- Tailwind theme aliases
- Global keyframes/animation tokens
- body-level defaults and transitions

### Responsive design patterns

- Tailwind breakpoint modifiers (`sm:`, `md:`, `lg:`)
- Fluid/calc sizing with CSS variables (`min-h-[calc(100dvh-var(--header-h))]`)
- Image `sizes` attributes for adaptive loading
- Motion accessibility with `motion-reduce:*`

```tsx
<div className="grid w-full max-w-300 grid-cols-1 ... lg:grid-cols-[1fr_auto_1fr]" />
```

```tsx
<div className="flex min-h-[calc(100dvh-var(--header-h))] ..." />
```

**Rule for MCP integration:** map Figma auto-layout/breakpoints into existing Tailwind breakpoint conventions instead of introducing custom media queries unless truly necessary.

---

## 7) Project Structure

### Overall organization

```text
src/
  app/          # App Router routes + layout + globals.css
  components/   # UI grouped by domain (home/layout/projects/quote/shared)
  data/         # content + UI configuration + themed mappings
  lib/          # helper utilities (asset path resolvers)
  three/        # Three.js rig and scene logic
  types/        # shared TypeScript contracts
scripts/        # asset prep automation (ffmpeg)
```

### Feature organization patterns

- Domain-first component folders (`home`, `projects`, `quote`)
- Cross-feature primitives in `shared`
- Route entrypoints are thin and compositional
- Feature behavior is often encoded in typed data maps in `src/data/**`

**Rule for MCP integration:** if Figma introduces a new feature area, add a new domain folder under `src/components/<feature>/` and keep route files in `src/app/<route>/page.tsx` thin.

---

## MCP + Figma implementation rules (actionable)

1. **Do not bypass token sources.** Add/adjust global tokens in `globals.css`, then wire semantic variants in typed TS maps where needed.
2. **Use typed data for variant-rich UI.** Extend `src/types/index.ts` and corresponding `src/data/**` records before adding branching JSX.
3. **Use `assetPath`/`mediaPath` everywhere** for remote assets to preserve environment portability.
4. **Preserve accessibility defaults** (`aria-*`, keyboard handlers, reduced-motion branches).
5. **Keep server/client boundaries intentional.** Add `"use client"` only for interactive pieces.
6. **Respect Next 16 setup.** Keep App Router conventions and existing `next.config.ts` static-export constraints.

---

## Known gaps to account for when importing from Figma

- No automated design-token sync pipeline exists yet.
- No Storybook/design review environment exists yet.
- Icon system is distributed (glyph strings + inline SVG + image logos), not centralized.
- `public/` is referenced by docs/scripts, but this workspace snapshot currently relies primarily on CDN URL helpers for runtime assets.

---

## Suggested low-risk next improvements

- Introduce a dedicated `src/data/theme.ts` to centralize all semantic color maps (`serviceColors`, project themes, etc.).
- Add a lightweight icon registry (`src/components/icons/**`) for consistency.
- Add a token export/import bridge (JSON) if Figma token sync becomes frequent.
- Optionally add Storybook for design QA snapshots.

# Bhaktapur Development Project — website

Next.js (App Router) build of the *Every Brick Tells a Story* design: 13 pages, dark/light theme, English/नेपाली toggle, and the design's scroll-driven animations and micro-interactions.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/project` | Project |
| `/exhibition` | Exhibition |
| `/exhibition/[slug]` | Exhibition panel (one per photograph pair) |
| `/then-and-now` | Then & Now |
| `/then-and-now/[slug]` | Then & Now detail |
| `/photo-archive` | Photo archive |
| `/timeline` | Timeline |
| `/voices` | Voices |
| `/resources` | Resources |
| `/partners` | Partners |
| `/visit` | Visit |
| `/contact` | Contact |

## Structure

- `app/layout.tsx`: fonts, `SiteProvider` (theme and language, saved in `localStorage`) and `SiteShell`.
- `components/SiteShell.tsx`: palette CSS variables, the brick page loader (replays on every route change), header, footer, and the reveal-on-scroll fallback.
- `components/Header.tsx`, `components/Footer.tsx`: shared navigation (the home page gets the transparent-over-hero header).
- `components/pages/*Page.tsx`: one client component per page. Each page's own CSS is rendered inline with the page, so class names never collide between pages.
- `lib/site.tsx`: theme palettes, navigation and the `useSite()` hook. `lib/data/*`: page content.
- `app/globals.css`: styles shared by every page (type classes, buttons, header, footer, reveal and float animations, loader).
- `public/images`: the design's photographs, drawings and logos.
- `design-source/`: the original design files these pages were ported from (reference only, not built).

## Animations

Most motion uses CSS scroll-driven animations (`animation-timeline: view()` / `scroll()`), as in the design: hero zoom and lift, word-by-word text sweep, pinned panels, sliding image doors, content float, and progress bars. Chromium-based browsers show all of it. Other browsers get the static layout the design falls back to, plus a JavaScript fade-up for `.reveal` blocks. All motion respects `prefers-reduced-motion`.

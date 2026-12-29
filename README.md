# Khadija's Living Sketchbook

Khadija El Haddad's portfolio: one hand-drawn 3D line through her story as a full stack web developer.
Black page, pastel ink (pink, mint, yellow, lavender, blue), JetBrains Mono + Caveat, wobbly borders, taped photo, scroll-drawn path, interactive 3D desk, 3D pencil case and 3D pop-up project pages.

Built with **Nuxt 4** (SSR, prerendered to static HTML), **Vue 3**, **TypeScript**, **Three.js** through **TresJS** (`@tresjs/nuxt`, `@tresjs/cientos`), and **Tailwind CSS v4**.

## Quick start

Needs Node 20+ (built and tested on Node 24).

```bash
npm install
npm run dev       # http://localhost:3000
npm run generate  # static build in .output/public
npm run preview   # serve the production build locally
```

The site is one prerendered route (`/`), plus `/sitemap.xml` and `/robots.txt` generated at build time.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project**, import the repository. Framework preset **Nuxt** is detected automatically.
3. Set the build settings:
   - Build command: `npm run generate`
   - Output directory: `.output/public`
   - Install command: `npm install`
4. Add the environment variable `NUXT_PUBLIC_SITE_URL` (Production) with your real URL, for example `https://khadija-elhaddad.vercel.app`. It is used for the canonical URL, Open Graph image URL, `sitemap.xml` and `robots.txt`. Without it, the site falls back to `https://khadija-elhaddad.vercel.app`.
5. Deploy, then add your custom domain in **Settings → Domains** and update `NUXT_PUBLIC_SITE_URL` to match, so the canonical and sitemap point at the live domain. Redeploy after changing the variable.

Or from the CLI: `npx vercel` (after `npx vercel login`), then `npx vercel --prod`.

## What to edit

- **All text and facts**: `app/data/portfolio.ts` (`site`, `bio`, `languages`, `skillGroups`, `projects`, `journey`, `navLinks`). Sections read only from this file.
- **Photo**: the taped photo is a hand-drawn placeholder, `public/images/photo.svg`. Replace it with your own picture (4:5 portrait works best, e.g. 600×750), update `site.photo` and `site.photoAlt` in `app/data/portfolio.ts`, and you can remove the old SVG.
- **Skills list**: taken from the CV (design, front-end, back-end, databases, DevOps, tools). Edit `skillGroups` to change it.
- **Phone number**: deliberately not published anywhere on the site.
- **Intro text / section names**: in each `app/components/sections/*.vue` file.
- **OG image**: `public/og-image.png` (1200×630). To rebuild it after changing the wording:
  ```bash
  npx playwright install chromium
  node scripts/og-image.mjs
  ```

## Project structure

```
nuxt.config.ts                 modules, Tailwind, fonts, siteUrl, prerender rules
app/
  app.vue                      page shell: DoodleRain + IntroCurtain (client only) + NuxtPage
  pages/index.vue              SEO head (title, description, canonical, OG, JSON-LD Person), section order
  data/portfolio.ts            every fact, link, skill, project and timeline entry
  assets/css/main.css          design tokens (@theme), wobbly cards, taped photo, sticky note, animations, reduced motion
  assets/css/sketch.css        pencil-case pockets, journey path, small-screen tweaks
  components/
    IntroCurtain.vue           CSS 3D notebook intro, name drawn with SVG, skippable (button + Esc)
    DoodleRain.vue             falling pastel doodles (2D canvas, paused off tab / during intro)
    SiteNav.vue                sticky nav, mobile menu, keyboard accessible
    CanvasSlot.vue             poster until ready, mounts one canvas near the viewport, unmounts it away
    DoodleCard.vue             hand-drawn SVG frame with reveal on scroll
    DeskPoster.vue, SketchPoster.vue   server-rendered SVG fallbacks for the 3D scenes
    ScrollInkLine.vue, TypeLine.vue    scroll-drawn line, typewriter line
    sections/                  Hero, About, Skills, Projects, Journey, Surprise, Contact
    three/
      SketchSurface.vue        TresCanvas setup: on-demand rendering, DPR cap 2, optional OrbitControls
      DeskCanvas.client.vue    + DeskScene.vue        hero desk: laptop, notebook, plant, mug
      PencilCaseCanvas.client.vue + PencilCaseScene.vue   six tool groups, click/tap a tool
      PopupBooksCanvas.client.vue + PopupBooksScene.vue   youCode + Bssahty pop-up pages
  composables/useMedia.ts      media flags, active loop, on-demand render loop
  composables/useSketchKit.ts  per-scene instance of the sketch kit
  utils/sketch3d.ts            hand-drawn 3D kit on plain Three.js geometry + dispose tracking
  utils/rough.ts, reveal.ts, ui.ts, webgl.ts   SVG path helpers, scroll reveal, small UI helpers, WebGL check
server/routes/                 sitemap.xml.ts, robots.txt.ts (prerendered)
public/                        favicon.svg, og-image.png, images/photo.svg
scripts/og-image.mjs           renders public/og-image.png with the real fonts
```

## 3D and performance notes

- **Three.js is used for the interactive scenes only**: the desk, the pencil case and the two pop-up pages. Each is a small model built from Three.js primitives with a dark pastel fill, a crisp outline plus a second slightly wobbly outline, so it reads as pen on paper. No `.glb` assets are loaded.
- **The intro notebook is CSS 3D + SVG**, not WebGL. It paints immediately, needs no GPU and keeps the first load light; the name is still "drawn" stroke by stroke and the whole intro can be skipped with the button or Esc (and is remembered for the session).
- **One canvas per section, lazy and on demand.** `CanvasSlot` shows the SVG poster until the canvas is near the viewport (160 px margin), then mounts it; the hero desk waits for the visitor's first interaction (scroll, pointer, touch, key) or 6 s, whichever comes first. A canvas that leaves the viewport is unmounted and its WebGL context is released.
- **On-demand frames.** Canvases use TresJS `render-mode="on-demand"`: a frame is drawn only while a scene animates, OrbitControls is moving, or a prop changes. Idle scenes cost no GPU time. Animations run on a wall clock, so they settle in the same time on slow devices.
- **Pixel ratio is capped at 2** (`dpr: [1, 2]`).
- **Disposal.** `utils/sketch3d.ts` tracks every geometry, material and texture it creates; scenes call `kit.dispose()` when unmounted.
- **Mobile**: fewer objects in each scene (2 laptop rows, no floating dots or pencil on the desk, 3 tools in the pencil case), and **OrbitControls only on wide screens with a mouse**. Touch screens never get orbit controls, so the canvas shows rows of the page's own `touch-action: pan-y` and never traps scrolling. Tool/book selection on touch uses tap targets.
- **Doodle rain** is a 2D canvas at ~30 fps with a 1.5× pixel cap; it pauses when the tab is hidden and while the intro is open (the intro sends a `sketchbook:intro` event).
- Fonts are preloaded (`rel="preload"`), which removed the font-swap layout shift.

## Accessibility and reduced motion

- Real semantic HTML: one `h1`, `h2` per section, lists for skills/timeline, `<details>` pockets that work without JavaScript, skip link, visible focus rings.
- 3D canvases are labelled with `role="img"` + `aria-label`; all the information is in the HTML below them, so it is readable without WebGL or JavaScript.
- `prefers-reduced-motion: reduce`: intro is skipped, scroll reveals and CSS animations are turned off, doodle rain is off, OrbitControls are disabled, scenes draw one static frame, and the "Shake the sketchbook" button settles the project cards at once instead of bursting doodles.
- The surprise burst uses the Web Animations API and removes its elements afterwards; nothing is kept around.

## SEO

- `app/pages/index.vue` sets title, description, canonical, Open Graph (image 1200×630, alt) and Twitter card, plus a JSON-LD `Person` (name, role, email, GitHub, LinkedIn, studies, languages, skills, projects).
- `server/routes/sitemap.xml.ts` and `server/routes/robots.txt.ts` generate both files from `NUXT_PUBLIC_SITE_URL` at build time (`lastmod` = build date).
- Everything is prerendered, so crawlers get the full page HTML.

## Lighthouse (real scores)

Measured on the static build (`.output/public` served locally without compression) with Lighthouse 13.9.1, default mobile preset and desktop preset:

| Preset  | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
|---------|-------------|---------------|----------------|-----|-----|-----|-----|-----|-------------|
| Mobile  | **97**      | **100**       | **100**        | **100** | 1.2 s | 1.2 s | 210 ms | 0 | 1.4 s |
| Desktop | **100**     | **100**       | **100**        | **100** | 0.3 s | 0.6 s | 70 ms | 0.002 | 0.6 s |

Notes on these numbers:

- Lighthouse runs without scrolling or interacting, so the 3D canvases are not mounted during the audit: the hero desk waits for the first interaction (or 6 s), and the pencil case / pop-up pages mount only when scrolled near. The audits therefore measure the initial page (HTML, CSS, fonts, small JS entry), which is what a visitor waits for. The 3D loads right after the visitor interacts.
- The audit machine had no GPU (WebGL ran in software), so live WebGL frame costs were not measured by Lighthouse. On a real phone or laptop the Three.js scenes render on the GPU.
- The local server sent files uncompressed; Vercel serves Brotli/gzip, so transfer sizes there are smaller.
- Re-run on your deployment with:
  ```bash
  npx lighthouse https://your-domain.vercel.app/ --view
  npx lighthouse https://your-domain.vercel.app/ --preset=desktop --view
  ```

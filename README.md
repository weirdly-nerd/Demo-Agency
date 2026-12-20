# The Brand Concept

An interactive 3D thermal-printer website for **The Brand Concept**, a digital creative and engineering studio.

Instead of a standard scrolling webpage, the entire site is rendered onto a physical 3D sheet of paper that feeds out of a `nerd_maxer` desktop thermal printer as you scroll, curls into a weighted paper roll at the top, and stays clickable and inspectable from any angle.

**Live demo:** [weirdly-nerd.github.io/Demo-Agency](https://weirdly-nerd.github.io/Demo-Agency/)

![The Brand Concept landing page](./docs/landing-preview.jpg)

---

## How it works

The site keeps the real React/HTML DOM as the single source of truth and bridges it into Three.js:

1. **Off-screen DOM → Tiled Canvas Textures** — `PrinterShell` renders the active Next.js route inside an accessible off-screen [Looseleaf UI](https://kevintngo.github.io/looseleaf/#/getting-started) `<Paper>` sheet, captures it with `html-to-image`, slices it into `1024px`-tall GPU-friendly `THREE.CanvasTexture` segments, and caches visited routes in memory.
2. **Scroll-Driven 3D Printer & Top Roll** — `Printer3D` builds the beveled `nerd_maxer` chassis, outlet slot, animated power LED, and dynamic backwards-curling paper coil in Three.js. Scrolling extends and retracts the printed sheet through world-space clipping planes welded to the printer slot.
3. **Interactive Raycasting & Fallback** — Hovering or clicking buttons and links on the 3D paper raycasts UV coordinates back to the live DOM elements, shows a 3D hover/press highlight, routes internal links through Next.js `router.push()`, and switches to a readable HTML view automatically if WebGL is unavailable or when focusing form inputs.
4. **Scribbled Editorial Backdrop** — `BrandBackdrop` generates a single `640×480` PNG canvas tile of overlapping lowercase Brand Concept phrases and repeats it seamlessly behind the 3D scene.

---

## Stack

- **Framework:** Next.js 15 (App Router, static export via `output: "export"`)
- **UI System:** Looseleaf UI components, Tailwind CSS v4, Radix UI, Lucide icons
- **3D & Capture:** Three.js (`THREE.WebGLRenderer`, `PCFShadowMap`, clipping planes) + `html-to-image`
- **Typography:** `Manrope`, `JetBrains Mono`, and `@fontsource/ibm-plex-mono`

---

## Project structure

```text
src/
├── app/                   # 27 statically exported routes (Home, Services, Work, About, Process, Insights, Contact, Studio, Legal, sitemap.xml, robots.txt)
├── components/
│   ├── printer-shell.tsx  # DOM-to-texture pipeline, route cache, UV click router, accessible fallback mode
│   ├── printer-3d.tsx     # Three.js printer assembly, spiral paper roll, raycaster, camera controller
│   ├── printer-3d/        # Extracted procedural paper grain textures & scene constants
│   ├── brand-backdrop.tsx # Cached scribbled canvas tile background
│   ├── telemetry.tsx      # Lightweight client runtime error buffer
│   ├── ui/                # Looseleaf UI primitives
│   └── blocks/            # Active Looseleaf page blocks
└── lib/
    ├── site-data.ts       # Agency copy, services, case studies, process stages, and articles
    └── ink/               # Looseleaf hand-drawn ink engine
```

---

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Click the power button on the front-left of the 3D printer to drop the printer into place and start feeding the page, then scroll to print or drag the printer body to inspect it in 3D.

### Production static export (GitHub Pages)

```bash
GITHUB_PAGES=true npm run build
```

This outputs the complete static site to `./out` with `basePath: "/Demo-Agency"` and `trailingSlash: true`.

> **Note:** Avoid running `npm run build` while `npm run dev` is running in the same directory so `.next` manifests do not collide.

---

## License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)** — see the [LICENSE](./LICENSE) file for the full text.

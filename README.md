# syedxd

Portfolio of Syed Muhammad Muhtasham, full stack developer. Live at [syedxd.vercel.app](https://syedxd.vercel.app).

## Stack

- **Next.js 16** (App Router) + **React 19**, **Tailwind CSS 4**
- **Three.js** via React Three Fiber + Drei for the hero scene (client / server / data layers with live request packets) and the 3D desk in the About section
- **GSAP** (ScrollTrigger, SplitText) for scroll-driven animation, text reveals and the pinned horizontal projects gallery
- **Lenis** for smooth scrolling, synced to GSAP's ticker
- **Framer Motion** for the navbar, mobile menu, cursor light, tilt cards, magnetic buttons and the experience tabs
- **cobe** for the draggable globe in the About section
- **Geist** (variable weight) so letters in the hero name and footer wordmark thicken as the cursor approaches

## Scripts

```bash
npm install
npm run dev       # http://localhost:3000
npm run build
npm start         # serve the production build
npm run lint
```

## Editing content

All copy lives in [`lib/data.js`](lib/data.js): profile, about text, stats, stack layers, experience and projects.

- Tech names in `layers[].tech` map to icons in [`components/ui/TechIcon.jsx`](components/ui/TechIcon.jsx).
- Each project's `art` picks a generated visual from [`components/ProjectArt.jsx`](components/ProjectArt.jsx) (`dashboard`, `nft`, `ai`, `orbit`, `type`, `site`). Set `live` to show a live-site link.
- The résumé is served from `public/resume.pdf`.
- The text typed on the 3D laptop is `desk.terminal`.

## 3D models

The desk in [`components/three/DeskScene.jsx`](components/three/DeskScene.jsx) uses models from [Poly Haven](https://polyhaven.com/models) (CC0, no credit required), compressed to about 900 KB in total. They download shortly before the desk scrolls into view, not on page load.

To add or swap one, put a `.glb` in `public/models/` and edit the `PROPS` list at the top of that file. Positions are in metres, with the desk surface at `y = 0`. Meshopt-compressed files work, Draco-compressed ones don't.

## Structure

```
app/            layout, page, global styles, Open Graph image
components/     page sections (Hero, About, Stack, Experience, Projects, Contact, ...)
components/three/   the 3D scenes (StackScene in the hero, DeskScene in About)
components/ui/  shared primitives (SplitReveal, Magnetic, Cursor, AnchorLink, ...)
lib/            content data, GSAP setup, shared runtime state
public/models/  3D models for the desk
```

All motion respects `prefers-reduced-motion`. With it on, the preloader, smooth scrolling and pinning are skipped, and the 3D scenes stay still.

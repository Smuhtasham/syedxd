# syedxd

Portfolio of Syed Muhammad Muhtasham, full stack developer. Live at [syedxd.vercel.app](https://syedxd.vercel.app).

## Stack

- **Next.js 16** (App Router) + **React 19**, **Tailwind CSS 4**
- **Three.js** via React Three Fiber + Drei for the hero scene (client / server / data layers with live request packets)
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
npm run preview   # serve the production build
```

## Editing content

All copy lives in [`lib/data.js`](lib/data.js): profile, about text, stats, stack layers, experience and projects.

- Tech names in `layers[].tech` map to icons in [`components/ui/TechIcon.jsx`](components/ui/TechIcon.jsx).
- Each project's `art` picks a generated visual from [`components/ProjectArt.jsx`](components/ProjectArt.jsx) (`dashboard`, `nft`, `ai`, `orbit`, `type`). Set `live` to show a live-site link.
- The résumé is served from `public/resume.pdf`.

## Structure

```
app/            layout, page, global styles, Open Graph image
components/     page sections (Hero, About, Stack, Experience, Projects, Contact, ...)
components/three/StackScene.jsx   the 3D hero scene
components/ui/  shared primitives (SplitReveal, Magnetic, Cursor, AnchorLink, ...)
lib/            content data, GSAP setup, shared runtime state
```

All motion respects `prefers-reduced-motion`. With it on, the preloader, smooth scrolling and pinning are skipped, and the 3D scene stays still.

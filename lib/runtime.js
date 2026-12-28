// Small client-side singletons shared across components without React re-renders.

// --- App ready (fires when the preloader starts lifting) ---
let ready = false
const readySubs = new Set()

export function markReady() {
  if (ready) return
  ready = true
  readySubs.forEach((fn) => fn())
  readySubs.clear()
}

export function onReady(fn) {
  if (ready) {
    fn()
    return () => {}
  }
  readySubs.add(fn)
  return () => readySubs.delete(fn)
}

export const isReady = () => ready

// --- Lenis instance ---
let lenis = null
export const setLenis = (instance) => { lenis = instance }
export const getLenis = () => lenis

// While a section is pinned, only GSAP's spacer around it keeps its real position.
function findSection(hash) {
  const el = document.getElementById(hash.slice(1))
  return el?.closest('.pin-spacer') ?? el
}

// `target` is a hash like '#work' or a scroll position in px.
export function scrollToTarget(target) {
  const to = typeof target === 'number' ? target : findSection(target)
  if (to === null) return
  if (lenis) lenis.scrollTo(to, { duration: 1.4, force: true })
  else if (typeof to === 'number') window.scrollTo(0, to)
  else to.scrollIntoView()
}

export function jumpToHash() {
  findSection(window.location.hash)?.scrollIntoView()
}

export function lockScroll(locked) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (locked) lenis?.stop()
  else lenis?.start()
}

// --- Hero scroll progress, read by the 3D scene every frame ---
export const heroState = { progress: 0 }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

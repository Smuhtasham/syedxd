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

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, force: true })
    return
  }
  if (target === 0 || target === '#top') {
    window.scrollTo(0, 0)
    return
  }
  document.querySelector(target)?.scrollIntoView()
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

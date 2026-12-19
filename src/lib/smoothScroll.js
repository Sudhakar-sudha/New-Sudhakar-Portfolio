import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide smooth scrolling (Lenis).
 * - Wheel / trackpad scrolling glides instead of jumping.
 * - Touch devices keep native scrolling (feels right on phones).
 * - Turned off when the visitor prefers reduced motion.
 * - In-page links like <a href="#contact"> scroll smoothly too.
 */

const NAV_OFFSET = -64; // navbar height

let lenis = null;
let tick = null;

export function startSmoothScroll() {
  if (lenis) return stopSmoothScroll;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    anchors: { offset: NAV_OFFSET },
  });

  // One clock for Lenis and GSAP, so scroll-linked animations never lag behind
  lenis.on("scroll", ScrollTrigger.update);
  tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return stopSmoothScroll;
}

export function stopSmoothScroll() {
  if (tick) gsap.ticker.remove(tick);
  tick = null;
  lenis?.destroy();
  lenis = null;
}

/** Pause / resume scrolling (e.g. while the loader or a menu is open). */
export function pauseScroll(paused) {
  if (!lenis) return;
  if (paused) lenis.stop();
  else lenis.start();
}

/** Smoothly scroll to an element, leaving room for the fixed navbar. */
export function scrollToElement(el, offset = NAV_OFFSET) {
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.2, force: true });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

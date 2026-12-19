// One easing curve for every animation on the site (calm, decelerating).
// Same curve as --ease-premium in index.css.
export const EASE = [0.22, 1, 0.36, 1];

// Standard "fade up when it scrolls into view" props for Framer Motion.
export const reveal = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration: 0.8, ease: EASE },
});

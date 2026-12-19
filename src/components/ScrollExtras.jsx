import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";
import { scrollToElement } from "../lib/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Small scroll helpers for the home page (GSAP):
 * - a thin gold reading-progress line at the very top
 * - a "back to top" button that appears after the first screen
 */
const ScrollExtras = () => {
  const barRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(barRef.current, { scaleX: 0, transformOrigin: "0% 50%" });
      gsap.to(barRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      gsap.set(btnRef.current, { autoAlpha: 0, y: 16 });
      const showButton = (show) =>
        gsap.to(btnRef.current, {
          autoAlpha: show ? 1 : 0,
          y: show ? 0 : 16,
          duration: 0.5,
          ease: "power3.out",
          overwrite: true,
        });
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.9,
        onEnter: () => showButton(true),
        onLeaveBack: () => showButton(false),
      });
    });

    // layout settles after images and fonts load
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[51] h-[2px] bg-gold"
      />
      <button
        ref={btnRef}
        type="button"
        aria-label="Back to top"
        onClick={() => scrollToElement(document.getElementById("home"), 0)}
        className="invisible fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-navy text-ivory transition-colors duration-300 hover:bg-royal sm:bottom-8 sm:right-8"
      >
        <ArrowUp className="h-5 w-5" strokeWidth={1.8} />
      </button>
    </>
  );
};

export default ScrollExtras;

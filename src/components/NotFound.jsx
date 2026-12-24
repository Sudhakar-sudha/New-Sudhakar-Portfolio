import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { EASE } from "../lib/motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: EASE },
});

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const previous = document.title;
    document.title = "Page not found | Sudhakar";
    return () => {
      document.title = previous;
    };
  }, []);

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-5 py-16 text-navy">
      <section className="mx-auto w-full max-w-2xl text-center">
        {/* Small label */}
        <motion.p
          {...fadeUp(0)}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          Error 404
        </motion.p>

        {/* 404 number */}
        <motion.h1
          {...fadeUp(0.1)}
          className="mt-8 select-none text-[clamp(5.5rem,20vw,11rem)] font-bold leading-none tracking-tighter text-navy"
        >
          404
        </motion.h1>

        {/* Thin gold rule */}
        <motion.span
          aria-hidden="true"
          className="mx-auto mt-6 block h-0.5 w-16 origin-center rounded-full bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
        />

        {/* Message */}
        <motion.h2 {...fadeUp(0.25)} className="mt-8 text-2xl font-semibold tracking-tight sm:text-3xl">
          This page doesn’t exist.
        </motion.h2>

        <motion.p {...fadeUp(0.35)} className="mx-auto mt-4 max-w-md text-base leading-7 text-slate">
          The link may be wrong, or the page has moved. Head back home to see my work, or go back to where
          you were.
        </motion.p>

        {/* Buttons */}
        <motion.div
          {...fadeUp(0.45)}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            to="/"
            className="group inline-flex min-w-44 items-center justify-center gap-2 rounded-full bg-royal px-6 py-3 font-semibold text-ivory transition-colors duration-300 hover:bg-navy"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m3 10 9-7 9 7" />
              <path d="M5 9v12h14V9" />
              <path d="M9 21v-8h6v8" />
            </svg>
            Go home
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex min-w-44 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 font-semibold text-navy transition-colors duration-300 hover:border-royal hover:text-royal"
          >
            <span aria-hidden="true">←</span>
            Go back
          </button>
        </motion.div>

        {/* Footer note */}
        <motion.div {...fadeUp(0.55)} className="mt-14 border-t border-line pt-6">
          <p className="text-sm text-slate">
            <span className="font-semibold text-navy">Sudhakar</span> · Senior Full Stack Engineer &amp; Freelancer
          </p>
          <p className="mt-1 text-xs text-gray-500">Lost on the web, but never lost in code.</p>
        </motion.div>
      </section>
    </main>
  );
};

export default NotFound;

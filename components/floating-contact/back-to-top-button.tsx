"use client";

/** Small white ↑ button that smoothly scrolls back to the top of the page. */

import { AnimatePresence, motion } from "framer-motion";

export default function BackToTopButton({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-navy/10 bg-white/90 text-navy shadow-md backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 sm:h-11 sm:w-11"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9 14V4M4 9l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

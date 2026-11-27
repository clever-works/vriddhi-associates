"use client";

/**
 * The small "mouse" at the bottom of the hero that hints visitors to
 * scroll down. Desktop only. Clicking it jumps to the About section.
 */

import { motion, useReducedMotion } from "framer-motion";

export default function ScrollCue() {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href="#about"
      aria-label="Scroll to About section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 1 }}
      className="focus-ring absolute bottom-6 left-1/2 hidden h-11 w-7 -translate-x-1/2 justify-center rounded-full border border-cream/25 pt-2 lg:flex"
    >
      <motion.span
        aria-hidden="true"
        className="block h-2 w-1 rounded-full bg-gold"
        animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.a>
  );
}

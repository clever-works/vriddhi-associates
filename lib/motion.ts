import { Variants } from "framer-motion";

/** Shared easing: a soft "expo out" curve that feels smooth, never snappy. */
export const ease = [0.22, 1, 0.36, 1] as const;

/** Fade in while rising and un-blurring. Used for most cards and headings. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: i * 0.1, ease },
    // Remove the filter once finished: a leftover blur(0px) keeps the
    // element on its own layer, which leaves faint lines at photo edges.
    transitionEnd: { filter: "none" },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.9, delay: i * 0.08, ease: "easeOut" },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

export const viewportOnce = { once: true, margin: "0px 0px -12% 0px" };

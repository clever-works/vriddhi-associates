"use client";

/**
 * The menu button on small screens. Its three lines animate into an ✕
 * when the menu is open.
 */

import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

type MenuButtonProps = {
  open: boolean;
  onDark: boolean;
  onToggle: () => void;
};

export default function MenuButton({ open, onDark, onToggle }: MenuButtonProps) {
  return (
    <button
      type="button"
      className={`focus-ring relative h-10 w-10 rounded-full transition-colors duration-300 lg:hidden ${
        onDark ? "text-cream hover:bg-cream/10" : "text-navy hover:bg-navy/5"
      }`}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={onToggle}
    >
      {/* top, middle and bottom line */}
      {[-6, 0, 6].map((offset, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -ml-[10px] -mt-px block h-[2px] w-5 rounded-full bg-current"
          initial={false}
          animate={
            open
              ? i === 1
                ? { opacity: 0, scaleX: 0.3, y: 0 }
                : { y: 0, rotate: i === 0 ? 45 : -45 }
              : { y: offset, rotate: 0, opacity: 1, scaleX: 1 }
          }
          transition={{ duration: 0.35, ease }}
        />
      ))}
    </button>
  );
}

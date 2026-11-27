"use client";

/**
 * The drop-down menu on small screens. It slides open, and the links
 * fade in one after another.
 */

import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/data/navigation";
import { ease } from "@/lib/motion";

const listMotion = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const linkMotion = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
};

const buttonMotion = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  // Close the menu first, then scroll. Scrolling while the menu collapses
  // gets cancelled by the browser, which left mobile visitors at the top.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  };

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="overflow-hidden lg:hidden"
        >
          <motion.ul
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={listMotion}
            className="flex flex-col gap-1 border-t border-navy/10 px-3 pb-5 pt-3 sm:px-5"
          >
            {navLinks.map((link) => (
              <motion.li key={link.href} variants={linkMotion}>
                <a
                  href={link.href}
                  onClick={(e) => goTo(e, link.href)}
                  className="focus-ring flex items-center justify-between rounded-xl px-3 py-3 font-display text-lg font-semibold text-navy transition-colors hover:bg-navy/5 hover:text-gold-dark"
                >
                  {link.label}
                  <span aria-hidden="true" className="text-gold">
                    &rarr;
                  </span>
                </a>
              </motion.li>
            ))}
            <motion.li variants={buttonMotion} className="mt-2">
              <a href="#contact" onClick={(e) => goTo(e, "#contact")} className="btn-navy w-full">
                Enquire Now
              </a>
            </motion.li>
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

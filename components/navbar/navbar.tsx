"use client";

/**
 * The top menu bar, fixed to the top of the screen.
 *
 * Over the dark hero it is transparent with light text. Once you scroll
 * (or open the mobile menu) it becomes a cream "glass" bar with navy text.
 *
 * Pieces in this folder:
 *   DesktopLinks  About / Services / Contact links (large screens)
 *   MenuButton    the animated ☰ / ✕ button (small screens)
 *   MobileMenu    the drop-down menu (small screens)
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
import DesktopLinks from "./desktop-links";
import MenuButton from "./menu-button";
import MobileMenu from "./mobile-menu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Remember whether the page has been scrolled down a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape, and if the screen grows to desktop size
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // While the bar is transparent it sits on the dark hero, so text must be light
  const onDark = !scrolled && !open;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <div
        className={`mx-auto max-w-7xl overflow-hidden rounded-2xl border transition-[background-color,border-color,box-shadow] duration-500 ease-out ${
          onDark
            ? "border-transparent bg-transparent"
            : "border-navy/10 bg-cream/95 shadow-[0_12px_40px_-18px_rgba(20,33,61,0.35)] backdrop-blur-xl"
        }`}
      >
        <nav aria-label="Primary" className="flex items-center justify-between px-3 py-2 sm:px-5">
          <a href="#top" className="focus-ring flex items-center gap-2 rounded-md">
            <Image
              src="/logo-small.png"
              alt="Vriddhi Associates logo"
              width={160}
              height={107}
              className={`w-auto rounded-md transition-[height] duration-500 ${
                scrolled ? "h-10 sm:h-11" : "h-11 sm:h-14"
              }`}
              priority
            />
          </a>

          <DesktopLinks onDark={onDark} />

          <a
            href="#contact"
            className={`hidden lg:inline-flex ${
              onDark ? "btn-gold !px-5 !py-2.5" : "btn-navy !px-5 !py-2.5"
            }`}
          >
            Enquire Now
          </a>

          <MenuButton open={open} onDark={onDark} onToggle={() => setOpen((v) => !v)} />
        </nav>

        <MobileMenu open={open} onClose={() => setOpen(false)} />
      </div>
    </motion.header>
  );
}

"use client";

/**
 * Hero: the first screen visitors see.
 *
 * It is built from four smaller pieces in this folder:
 *   HeroBackground  grid and glows behind everything
 *   HeroIntro       welcome heading, text and buttons (left)
 *   HeroPhoto       welcome photo with frame and quote card (right)
 *   ScrollCue       "scroll down" hint at the bottom
 *
 * This file only lays them out and adds a gentle scroll effect on desktop.
 */

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HeroBackground from "./hero-background";
import HeroIntro from "./hero-intro";
import HeroPhoto from "./hero-photo";
import ScrollCue from "./scroll-cue";

/** True on screens 1024px and wider. */
function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Scroll parallax only on desktop, where the whole hero fits on one screen.
  // On phones and tablets the photo sits below the text, and parallax would
  // push it out of the section and dim content the visitor is reading.
  const parallax = useIsDesktop() && !reduce;

  const imageY = useTransform(scrollYProgress, [0, 1], [0, parallax ? 80 : 0]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, parallax ? 1.08 : 1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, parallax ? 60 : 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, parallax ? 0.2 : 1]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy pt-24"
    >
      <HeroBackground />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-px relative mx-auto grid w-full max-w-7xl items-center gap-12 py-12 lg:grid-cols-[1fr,1.1fr] lg:gap-12 xl:gap-16 lg:py-16"
      >
        <HeroIntro />
        <HeroPhoto y={imageY} scale={photoScale} />
      </motion.div>

      <ScrollCue />
    </section>
  );
}

"use client";

/**
 * Left side of the hero: the services pill, "Welcome to Vriddhi Associates"
 * heading, intro paragraphs and the Enquire / WhatsApp buttons.
 * Each line fades up one after another when the page loads.
 */

import { motion, Variants } from "framer-motion";
import { ease } from "@/lib/motion";
import { whatsappLink } from "@/lib/site";

/** Heading lines slide up out of a blur, one after the other. */
const word: Variants = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease },
  }),
};

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function HeroIntro() {
  return (
    <div className="max-w-2xl">
      <motion.p
        {...rise(0)}
        className="inline-flex items-start gap-2.5 rounded-2xl border border-gold/25 bg-gold/[0.06] px-4 py-2 font-body text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-gold backdrop-blur-sm sm:text-xs"
      >
        <span className="relative mt-[0.4em] flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
        </span>
        <span>
          Property Solutions &middot; Branding &amp; Marketing &middot; MSME
          Consulting &middot; <span className="whitespace-nowrap">Multi-Level Parking</span>
        </span>
      </motion.p>

      <h1 className="mt-7 font-display font-extrabold tracking-tight">
        <span className="block overflow-hidden pb-1">
          <motion.span
            custom={0}
            initial="hidden"
            animate="visible"
            variants={word}
            className="block text-2xl font-bold text-cream/90 sm:text-3xl lg:text-[2rem]"
          >
            Welcome to
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-2">
          <motion.span
            custom={1}
            initial="hidden"
            animate="visible"
            variants={word}
            className="block text-[2.6rem] leading-[1.05] text-gold sm:text-6xl lg:whitespace-nowrap lg:text-[3.1rem] xl:text-[3.75rem]"
          >
            Vriddhi Associates
          </motion.span>
        </span>
      </h1>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.6, ease }}
        className="mt-4 block h-1 w-20 origin-left rounded-full bg-gradient-to-r from-gold to-gold-light"
      />

      <motion.p
        {...rise(0.5)}
        className="mt-6 max-w-xl font-body text-lg leading-relaxed text-cream/85 sm:text-xl"
      >
        Vriddhi Associates brings together property, marketing, business
        consulting and parking solutions under one platform.
      </motion.p>

      <motion.div
        {...rise(0.6)}
        className="mt-4 max-w-xl space-y-3 font-body text-[15px] leading-relaxed text-cream/60"
      >
        <p>
          We work with property owners, businesses, MSMEs, developers and
          organisations, connecting them with the right opportunities,
          services and professional support.
        </p>
        <p>
          Our expertise combines real estate solutions, branding &amp;
          marketing, MSME business consulting, and multi-level car parking
          solutions through our associated networks and industry partners.
        </p>
      </motion.div>

      <motion.p
        {...rise(0.7)}
        className="mt-6 flex max-w-xl items-start gap-3 font-display text-base font-semibold leading-snug text-gold sm:text-lg"
      >
        <span aria-hidden="true" className="mt-[0.55em] h-px w-6 shrink-0 bg-gold" />
        <span>
          One platform. Multiple solutions &mdash; property, marketing, MSME
          consulting and smart parking.
        </span>
      </motion.p>

      <motion.div
        {...rise(0.8)}
        className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:gap-4"
      >
        <a href="#contact" className="btn-gold group">
          Enquire Now
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </a>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-light"
        >
          WhatsApp Us
        </a>
      </motion.div>
    </div>
  );
}

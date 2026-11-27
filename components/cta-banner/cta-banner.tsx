"use client";

/**
 * The navy "Contact Us Today" banner that sits between
 * "Who We Serve" and the Contact section.
 */

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function CtaBanner() {
  return (
    <section className="bg-navy py-20">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl border border-gold/25 bg-navy-soft p-8 sm:p-12 md:flex-row md:items-center lg:p-14"
        >
          {/* background glow and grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-[90px] motion-safe:animate-glow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grow-grid bg-grid opacity-20 [mask-image:linear-gradient(90deg,transparent,#000)]"
          />

          <div className="relative">
            <p className="eyebrow-light">Let&rsquo;s build growth together</p>
            <h2 className="section-title max-w-lg text-cream">
              Whatever you&rsquo;re building, we&rsquo;re ready to support it.
            </h2>
            <p className="mt-3 max-w-md font-body text-sm text-cream/60">
              Whether you&rsquo;re launching a project, expanding your
              business, or searching for the right property, Vriddhi
              Associates is here to support you every step of the way.
            </p>
          </div>

          <a href="#contact" className="btn-gold group relative shrink-0 !px-8">
            Contact Us Today
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

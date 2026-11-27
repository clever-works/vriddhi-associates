"use client";

/**
 * About section: three cards for Vision, Mission and Core values.
 * The text lives in data/about.ts.
 */

import { motion } from "framer-motion";
import { mission, vision } from "@/data/about";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import AboutCard from "./about-card";
import CoreValues from "./core-values";

export default function About() {
  return (
    <section id="about" className="bg-cream py-24">
      <div className="container-px mx-auto max-w-7xl">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="eyebrow"
        >
          About us
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AboutCard label="Vision">
            <p className="mt-3 font-body text-navy/80">{vision}</p>
          </AboutCard>

          <AboutCard label="Mission">
            <p className="mt-3 font-body text-navy/80">{mission}</p>
          </AboutCard>

          <AboutCard label="Core values" className="sm:col-span-2 lg:col-span-1">
            <CoreValues />
          </AboutCard>
        </motion.div>
      </div>
    </section>
  );
}

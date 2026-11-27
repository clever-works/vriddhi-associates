"use client";

/**
 * "Why choose us" section: heading on the left, grid of reasons on the right.
 * The reasons live in data/why-choose-us.ts.
 */

import { motion } from "framer-motion";
import { reasons } from "@/data/why-choose-us";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/shared/section-heading";
import ReasonCard from "./reason-card";

export default function WhyChooseUs() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr,1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Why choose us"
            title="A partner who shows up like a teammate."
            description="We keep our client roster focused so every property gets hands-on attention, from the first enquiry to ongoing management."
          />

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="grid gap-4 sm:grid-cols-2"
          >
            {reasons.map((reason) => (
              <ReasonCard key={reason} text={reason} />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

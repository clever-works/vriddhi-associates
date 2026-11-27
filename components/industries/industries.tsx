"use client";

/**
 * "Who We Serve" section: a cloud of labels for the groups we help.
 * The list lives in data/audiences.ts.
 */

import { motion } from "framer-motion";
import { audiences } from "@/data/audiences";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/shared/section-heading";
import AudienceChip from "./audience-chip";

export default function Industries() {
  return (
    <section id="industries" className="bg-cream pb-24 pt-4 lg:pb-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading eyebrow="Who we support" title="Who We Serve" className="max-w-lg" />

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-10 flex flex-wrap gap-3"
        >
          {audiences.map((audience) => (
            <AudienceChip key={audience} label={audience} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

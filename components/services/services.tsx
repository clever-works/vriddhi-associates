"use client";

/**
 * "Our Services" section: heading plus one card per service.
 * The card layout lives in service-card.tsx (same folder);
 * text and photos live in data/services.ts.
 */

import { motion } from "framer-motion";
import { services } from "@/data/services";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/shared/section-heading";
import ServiceCard from "./service-card";

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-navy py-24 lg:py-32">
      {/* soft gold glow in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading
          tone="light"
          eyebrow="What we do"
          title="Our Services"
          description="Property solutions, branding & marketing, MSME business consulting, and multi-level car parking."
          className="max-w-xl"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

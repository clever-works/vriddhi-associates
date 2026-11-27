"use client";

/** One rounded label in "Who We Serve" (for example "NRIs"). It lifts on hover. */

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export default function AudienceChip({ label }: { label: string }) {
  return (
    <motion.li
      variants={fadeUp}
      className="cursor-default rounded-full border border-navy/15 bg-white px-5 py-2.5 font-body text-sm font-medium text-navy/80 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold hover:text-gold-dark hover:shadow-[0_12px_24px_-12px_rgba(201,162,39,0.6)]"
    >
      {label}
    </motion.li>
  );
}

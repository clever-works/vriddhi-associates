"use client";

/**
 * One white card in the About section (Vision, Mission or Core values).
 * A gold bar slides across the top on hover.
 */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

type AboutCardProps = {
  label: string;
  className?: string;
  children: ReactNode;
};

export default function AboutCard({ label, className = "", children }: AboutCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      className={`card-lift group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-8 shadow-sm ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      <h3 className="eyebrow">{label}</h3>
      {children}
    </motion.div>
  );
}

"use client";

/** One reason in "Why choose us": a gold tick and a short line of text. */

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import CheckIcon from "@/components/shared/check-icon";

export default function ReasonCard({ text }: { text: string }) {
  return (
    <motion.li
      variants={fadeUp}
      className="card-lift group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-5"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-navy shadow-[0_6px_16px_-6px_rgba(201,162,39,0.8)] transition-transform duration-500 ease-out group-hover:rotate-[360deg] group-hover:scale-110">
        <CheckIcon />
      </span>
      <span className="font-body text-sm font-medium text-navy/85">{text}</span>
    </motion.li>
  );
}

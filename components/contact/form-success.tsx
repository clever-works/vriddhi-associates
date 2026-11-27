"use client";

/** The "Message sent" card that replaces the form after a successful send. */

import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
import CheckIcon from "@/components/shared/check-icon";

export default function FormSuccess() {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl border border-gold/30 bg-white p-10 text-center shadow-sm"
    >
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 18 }}
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy"
      >
        <CheckIcon size={24} />
      </motion.span>
      <p className="font-display text-2xl font-bold text-navy">Message sent.</p>
      <p className="mt-2 max-w-xs font-body text-sm text-slate">
        Thank you for reaching out. We&rsquo;ll get back to you shortly.
      </p>
    </motion.div>
  );
}

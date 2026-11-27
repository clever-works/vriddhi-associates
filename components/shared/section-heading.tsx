"use client";

/**
 * The heading used at the top of most sections:
 * a small gold label (eyebrow), the big title, and an optional line of text.
 *
 * tone="dark"  → navy text, for cream sections (default)
 * tone="light" → cream text, for navy sections
 *
 * Anything placed inside <SectionHeading>...</SectionHeading> appears
 * underneath and fades in together with the heading.
 */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "dark" | "light";
  /** id for the <h2>, so the section can point to it with aria-labelledby */
  titleId?: string;
  className?: string;
  children?: ReactNode;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  titleId,
  className,
  children,
}: SectionHeadingProps) {
  const light = tone === "light";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className={className}
    >
      <p className={light ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>
      <h2 id={titleId} className={`section-title ${light ? "text-cream" : "text-navy"}`}>
        {title}
      </h2>
      {description && (
        <p
          className={
            light
              ? "mt-3 font-body text-sm leading-relaxed text-cream/60"
              : "mt-4 max-w-md font-body text-slate"
          }
        >
          {description}
        </p>
      )}
      {children}
    </motion.div>
  );
}

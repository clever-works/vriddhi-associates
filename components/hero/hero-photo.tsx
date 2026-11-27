"use client";

/**
 * The welcome photo on the right of the hero, with its gold frame,
 * location badge and the "Vriddhi means Growth" quote card.
 *
 * `y` and `scale` come from the hero's scroll position, so the photo
 * drifts and zooms gently as you scroll (desktop only).
 */

import Image from "next/image";
import { motion, MotionValue } from "framer-motion";
import { ease } from "@/lib/motion";
import { site } from "@/lib/site";

type HeroPhotoProps = {
  y: MotionValue<number>;
  scale: MotionValue<number>;
};

export default function HeroPhoto({ y, scale }: HeroPhotoProps) {
  return (
    <motion.div
      style={{ y }}
      className="w-full max-w-2xl pb-10 sm:pb-20 lg:max-w-none lg:pb-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.35, ease }}
        className="relative"
      >
        {/* gold frame offset behind the photo */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: -14, y: 14 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, delay: 1, ease }}
          className="absolute -right-3 -top-3 bottom-8 left-8 rounded-[1.75rem] border border-gold/40 sm:-right-5 sm:-top-5"
        />
        <motion.div
          initial={{ clipPath: "inset(12% 12% 12% 12% round 1.5rem)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 1.5rem)" }}
          transition={{ duration: 1.4, delay: 0.35, ease }}
          className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-navy-soft shadow-[0_50px_100px_-40px_rgba(0,0,0,0.75)] ring-1 ring-cream/10 lg:aspect-[4/3]"
        >
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image
              src="/welcome.jpg"
              alt="Chennai apartment towers at sunset, seen from a desk with a safety helmet, building plans and wooden blocks showing property, growth, people and parking icons"
              fill
              priority
              sizes="(min-width: 1024px) 640px, (min-width: 640px) 576px, 100vw"
              className="object-cover object-[center_65%] lg:object-[72%_65%]"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/0 to-navy/10"
          />

          {/* location badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease }}
            className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-navy/60 px-3 py-1.5 font-body text-[11px] font-semibold text-cream backdrop-blur-md sm:right-4 sm:top-4 sm:text-xs"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-gold">
              <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="2.5" fill="currentColor" />
            </svg>
            Chennai, Tamil Nadu
          </motion.div>
        </motion.div>

        {/* quote card overlapping the photo */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease }}
          className="relative -mt-10 ml-4 mr-4 rounded-2xl border border-gold/25 bg-navy-deep/85 p-5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:absolute sm:-bottom-16 sm:-left-6 sm:m-0 sm:max-w-xs"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-gold/70">
            <path d="M9.6 6C6.5 7.4 4.5 10.2 4.5 13.6c0 2.6 1.6 4.4 3.8 4.4 1.9 0 3.3-1.4 3.3-3.2 0-1.8-1.3-3.1-3-3.1-.3 0-.6 0-.8.1.4-1.7 1.8-3.3 3.6-4.3L9.6 6Zm9 0c-3.1 1.4-5.1 4.2-5.1 7.6 0 2.6 1.6 4.4 3.8 4.4 1.9 0 3.3-1.4 3.3-3.2 0-1.8-1.3-3.1-3-3.1-.3 0-.6 0-.8.1.4-1.7 1.8-3.3 3.6-4.3L18.6 6Z" />
          </svg>
          <blockquote className="mt-2 font-display text-sm font-semibold italic leading-relaxed text-cream/90">
            &ldquo;Vriddhi&rdquo; means Growth &mdash; we protect and grow
            every property we manage as if it were our own.
          </blockquote>
        </motion.figure>
      </motion.div>
    </motion.div>
  );
}

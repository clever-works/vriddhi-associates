"use client";

/**
 * Testimonials section: client quotes on a strip that scrolls sideways
 * on its own and pauses when you hover over it.
 * For visitors who prefer reduced motion, it becomes a strip they scroll themselves.
 * The quotes live in data/testimonials.ts.
 */

import { useReducedMotion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import SectionHeading from "@/components/shared/section-heading";
import TestimonialCard from "./testimonial-card";

export default function Testimonials() {
  const reduce = useReducedMotion();
  // The list is repeated twice so the strip can loop without a visible jump.
  const strip = reduce ? testimonials : [...testimonials, ...testimonials];

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="overflow-hidden bg-cream py-24"
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="In their words"
          title={<>Clients who&rsquo;ve worked with us</>}
          titleId="stories-heading"
        />
      </div>

      <div
        className={`mask-fade-x group mt-14 flex ${
          reduce ? "overflow-x-auto" : "overflow-hidden"
        }`}
      >
        <div
          className={`flex w-max shrink-0 py-4 ${
            reduce ? "" : "animate-marquee group-hover:[animation-play-state:paused]"
          }`}
        >
          {strip.map((testimonial, i) => (
            <TestimonialCard
              key={i}
              testimonial={testimonial}
              hidden={i >= testimonials.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

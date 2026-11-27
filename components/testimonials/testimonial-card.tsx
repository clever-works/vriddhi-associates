/**
 * One client quote card: stars, the quote, and the client's name and role.
 *
 * `hidden` is set on the duplicate copies used to make the scrolling
 * strip loop seamlessly, so screen readers only read each quote once.
 */

import type { Testimonial } from "@/data/testimonials";
import StarRating from "./star-rating";

type TestimonialCardProps = {
  testimonial: Testimonial;
  hidden?: boolean;
};

export default function TestimonialCard({ testimonial, hidden }: TestimonialCardProps) {
  return (
    <figure
      aria-hidden={hidden ? "true" : undefined}
      className="w-[300px] shrink-0 pl-6 sm:w-[400px]"
    >
      <div className="card-lift flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-7 shadow-sm sm:p-8">
        <StarRating />
        <blockquote className="mt-4 font-display text-base italic leading-relaxed text-navy sm:text-lg">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-auto pt-6 font-body text-sm font-semibold text-navy/80">
          {testimonial.name}
          <span className="mt-0.5 block font-body text-xs font-normal uppercase tracking-wide text-slate">
            {testimonial.role}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

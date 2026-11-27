"use client";

/**
 * One card in the "Our Services" section: photo on top, then the
 * title, description and the list of what's included.
 *
 * All text and the photo come from data/services.ts.
 */

import Image from "next/image";
import { motion } from "framer-motion";
import type { ServicePillar } from "@/data/services";
import { ease, fadeUp } from "@/lib/motion";
import { serviceIcons } from "./service-icons";

export default function ServiceCard({ service }: { service: ServicePillar }) {
  const Icon = serviceIcons[service.id];

  return (
    <motion.article
      variants={fadeUp}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-cream/10 bg-navy-soft transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_30px_60px_-30px_rgba(201,162,39,0.45)]"
    >
      {/* Photo: unveils on scroll, zooms slowly on hover */}
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease }}
        className="relative aspect-[16/9] overflow-hidden"
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1280px) 600px, (min-width: 640px) 50vw, 100vw"
          className={`object-cover ${service.imagePosition ?? "object-center"} transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
        />
        {/* fades the photo into the card colour */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-soft via-navy-soft/10 to-navy-soft/0"
        />
      </motion.div>

      <div className="relative flex flex-1 flex-col px-7 pb-7 sm:px-8 sm:pb-8">
        {/* soft gold glow on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-48 w-48 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
        />

        {/* Icon badge sits half over the photo */}
        <div className="relative -mt-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold shadow-lg ring-1 ring-gold/30 transition-all duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-gold group-hover:text-navy">
          {Icon && <Icon />}
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-cream">
          {service.title}
        </h3>
        {service.subtitle && (
          <p className="mt-2 font-display text-sm font-semibold leading-relaxed text-gold">
            {service.subtitle}
          </p>
        )}
        <p className="mt-3 font-body text-sm leading-relaxed text-cream/60">
          {service.blurb}
        </p>
        {service.details && (
          <p className="mt-3 font-body text-sm leading-relaxed text-cream/60">
            {service.details}
          </p>
        )}
        {service.listHeading && (
          <p className="mt-5 font-body text-sm font-semibold text-cream/80">
            {service.listHeading}
          </p>
        )}

        <ul className="mt-6 space-y-2 border-t border-cream/10 pt-6">
          {service.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 font-body text-sm text-cream/75"
            >
              <span
                aria-hidden="true"
                className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
              />
              {item}
            </li>
          ))}
        </ul>

        {service.closing && (
          <p className="mt-5 font-body text-sm leading-relaxed text-cream/60">
            {service.closing}
          </p>
        )}
      </div>
    </motion.article>
  );
}

/**
 * Site footer: logo, Facebook link, services list, tagline,
 * copyright and the "Developed by Clever Works" credit.
 *
 * Phones and tablets: everything is stacked and centred.
 * Laptops and up (lg): logo on the left, services in the middle, tagline on the right.
 */

import Image from "next/image";
import FacebookLink from "./facebook-link";
import DeveloperCredit from "./developer-credit";

const footerServices = [
  "Property Solutions",
  "Branding & Marketing",
  "MSME Consulting",
  "Multi-Level Parking",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep pb-28 pt-10 sm:pb-10">
      <div className="container-px mx-auto flex max-w-7xl flex-col items-center gap-6 border-t border-cream/10 pt-8 text-center lg:flex-row lg:justify-between lg:gap-10 lg:text-left">
        <div className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo-small.png"
            alt="Vriddhi Associates logo"
            width={140}
            height={93}
            className="h-10 w-auto rounded bg-cream/95 p-1"
          />
          <FacebookLink />
        </div>

        {/* Gold dots between items, shown only at widths where the list fits on one line */}
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 font-body text-sm text-cream/60 lg:justify-start">
          {footerServices.map((service, i) => (
            <li key={service} className="flex items-center gap-4 whitespace-nowrap">
              {i > 0 && (
                <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-gold/60 md:inline-block lg:hidden xl:inline-block" />
              )}
              {service}
            </li>
          ))}
        </ul>

        <p className="shrink-0 font-display text-sm italic text-gold/80">
          &ldquo;Your Trusted Property Partner in Chennai.&rdquo;
        </p>
      </div>

      <p className="mt-6 text-center font-body text-xs text-cream/30">
        &copy; {new Date().getFullYear()} Vriddhi Associates. All rights reserved.
      </p>
      <DeveloperCredit />
    </footer>
  );
}

/** Navy phone button. Tapping it calls the main number from lib/site.ts. */

import { site } from "@/lib/site";

const mainPhone = site.phones[0];

export default function CallButton() {
  return (
    <a
      href={`tel:${mainPhone.tel}`}
      aria-label={`Call Vriddhi Associates at ${mainPhone.display}`}
      className="focus-ring flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold shadow-lg ring-1 ring-gold/50 transition-transform duration-300 hover:scale-110 sm:h-14 sm:w-14"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.6 10.8c1.3 2.6 3.5 4.7 6.1 6.1l2-2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.7c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.3 1l-2.1 2.3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

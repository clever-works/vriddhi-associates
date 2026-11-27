/** Round Facebook icon button in the footer. The link comes from lib/site.ts. */

import { site } from "@/lib/site";

export default function FacebookLink() {
  return (
    <a
      href={site.facebook}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Vriddhi Associates on Facebook"
      className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 12.06C22 6.51 17.52 2 12 2S2 6.51 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
      </svg>
    </a>
  );
}

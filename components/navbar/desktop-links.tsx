/**
 * The menu links shown on large screens, with a gold underline on hover.
 * `onDark` switches to light text while the bar sits over the navy hero.
 */

import { navLinks } from "@/data/navigation";

export default function DesktopLinks({ onDark }: { onDark: boolean }) {
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {navLinks.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className={`focus-ring group relative rounded-full px-4 py-2 font-body text-sm font-medium transition-colors duration-300 ${
              onDark ? "text-cream/85 hover:text-gold" : "text-navy/80 hover:text-gold-dark"
            }`}
          >
            {link.label}
            <span
              aria-hidden="true"
              className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

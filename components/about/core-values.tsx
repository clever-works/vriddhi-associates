/** The list of core values, shown as small pills inside the About section. */

import { coreValues } from "@/data/about";

export default function CoreValues() {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {coreValues.map((value) => (
        <li
          key={value}
          className="rounded-full bg-navy/5 px-3 py-1 font-body text-sm text-navy/75 transition-colors duration-300 hover:bg-gold/15 hover:text-navy"
        >
          {value}
        </li>
      ))}
    </ul>
  );
}

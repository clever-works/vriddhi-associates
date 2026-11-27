export function PropertySolutionsIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M5 15 L16 6 L27 15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 14 V26 H24 V14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 26 V19 H18.5 V26"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandingIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 2.5 V7 M16 25 V29.5 M2.5 16 H7 M25 16 H29.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function BusinessIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M4 27 L11 18 L16.5 22.5 L28 8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M20 8 H28 V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ParkingIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 27V5h10a7 7 0 0 1 0 14h-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 27h22M22 27V8h5v19M22 14h5M22 20h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Which icon goes with which service (keyed by the service id in data/services.ts). */
export const serviceIcons: Record<string, () => JSX.Element> = {
  "property-solutions": PropertySolutionsIcon,
  "branding-marketing": BrandingIcon,
  "business-consultant-msme": BusinessIcon,
  "multi-level-car-parking": ParkingIcon,
};

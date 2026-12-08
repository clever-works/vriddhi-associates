/** "Developed by Clever Works" line at the very bottom of the footer. */

export default function DeveloperCredit() {
  return (
    <p className="mt-3 text-center font-body text-xs text-cream/40">
      Developed by{" "}
      <a
        href="https://clever-works.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring rounded-sm font-semibold text-gold/80 underline-offset-4 transition-colors hover:text-gold hover:underline"
      >
        Clever Works
      </a>
    </p>
  );
}

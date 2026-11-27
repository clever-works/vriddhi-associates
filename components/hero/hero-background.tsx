/**
 * Decorative background behind the hero: a faint grid and two slowly
 * moving glows. Purely visual, hidden from screen readers.
 */

export default function HeroBackground() {
  return (
    <>
      <div
        className="absolute inset-0 bg-grow-grid bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-[120px] motion-safe:animate-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 h-[32rem] w-[32rem] rounded-full bg-navy-soft blur-[100px] motion-safe:animate-glow [animation-delay:-6s]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-deep/70"
        aria-hidden="true"
      />
    </>
  );
}

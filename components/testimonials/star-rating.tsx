/** Five gold stars shown at the top of each testimonial. */
export default function StarRating() {
  return (
    <div aria-hidden="true" className="flex gap-1 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 0.7l2.09 4.24 4.68.68-3.39 3.3.8 4.66L8 11.35l-4.18 2.2.8-4.66-3.39-3.3 4.68-.68z" />
        </svg>
      ))}
    </div>
  );
}

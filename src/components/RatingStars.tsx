import { useId } from "react";

/*
 * Five stars filled to the exact rating (4.3 → four full stars and 30% of the fifth). Decorative:
 * the number is always given in text next to it, so the stars are hidden from screen readers
 * unless a label is passed.
 */
export function RatingStars({ value, className = "size-5", label }: { value: number; className?: string; label?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <span className="flex items-center gap-0.5" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.min(1, Math.max(0, value - (i - 1)));
        const id = `rs${uid}-${i}`;
        return (
          <svg key={i} viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
            <defs><linearGradient id={id}><stop offset={`${fill * 100}%`} stopColor="#E9A516" /><stop offset={`${fill * 100}%`} stopColor="#D7E2E7" /></linearGradient></defs>
            <path fill={`url(#${id})`} d="M12 2.8l2.83 5.73 6.32.92-4.57 4.46 1.08 6.3L12 17.24l-5.66 2.97 1.08-6.3L2.85 9.45l6.32-.92L12 2.8Z" />
          </svg>
        );
      })}
    </span>
  );
}

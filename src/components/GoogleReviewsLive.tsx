"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { REVIEWS_SHOWN, type PublicReview, type ReviewsPayload } from "@/lib/reviewsShared";

/*
 * Browser half of the Google reviews section. Fetches /api/reviews once, when the section is within
 * ~1,200px of the screen (so nothing is requested for visitors who never scroll that far and the
 * reviews are in place before they're seen). Until then – or if Google is unavailable, not yet set
 * up, or there are no reviews – it shows `children` (the static compact invitation). When genuine
 * reviews exist it expands into the full section. No third-party scripts.
 */
type Links = { read: string | null; write: string | null };
export function GoogleReviewsLive({ children, headingId, links }: { children: ReactNode; headingId: string; links: Links }) {
  const ref = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<ReviewsPayload | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      fetch("/api/reviews", { signal: AbortSignal.timeout(8000) })
        .then((r) => (r.ok ? r.json() : null))
        .then((j: ReviewsPayload | null) => { if (j && j.status === "ok" && Array.isArray(j.reviews)) setData(j); })
        .catch(() => {});
    };
    if (!("IntersectionObserver" in window)) { load(); return; }
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { load(); io.disconnect(); } }, { rootMargin: "1200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const reviews = data?.reviews.slice(0, REVIEWS_SHOWN) ?? [];
  const hasReviews = !!data && reviews.length > 0 && (data.count ?? 0) > 0;

  return (
    <div ref={ref} data-reviews-state={hasReviews ? "reviews" : "empty"}>
      {hasReviews ? (
        <>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Customer reviews</p>
              <h2 id={headingId} className="mt-3 text-3xl font-extrabold sm:text-[2.5rem]">Reviews on Google</h2>
              <p className="mt-4 text-lg leading-relaxed">Genuine reviews from Swept&apos;s Google Business Profile, shown here as customers publish them.</p>
            </div>
            {(links.read || links.write) && (
              <div className="flex flex-wrap gap-3">
                {links.read && (
                  <a href={links.read} target="_blank" rel="noopener noreferrer" className="btn-outline !min-h-12 whitespace-nowrap !px-5">
                    Read all reviews<span className="sr-only"> on Google (opens in a new tab)</span>
                  </a>
                )}
                {links.write && (
                  <a href={links.write} target="_blank" rel="noopener noreferrer" className="btn-outline !min-h-12 whitespace-nowrap !px-5">
                    Write a Google review<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}
          </div>
          {data.rating != null && data.count ? (
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1" aria-label={`Rated ${data.rating.toFixed(1)} out of 5 from ${data.count} Google ${data.count === 1 ? "review" : "reviews"}`}>
              <span aria-hidden="true" className="font-display text-4xl font-extrabold text-navy">{data.rating.toFixed(1)}</span>
              <Stars value={data.rating} className="size-6" />
              <span aria-hidden="true" className="text-slate">{data.count} Google {data.count === 1 ? "review" : "reviews"}</span>
            </p>
          ) : null}
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </ul>
          <p className="mt-6 text-sm text-slate">
            {data.count && data.count > reviews.length ? `Showing the ${reviews.length} most recent of ${data.count} reviews. ` : ""}Reviews and ratings from {data.source === "places" ? "Google Maps" : "Google"}.
          </p>
        </>
      ) : (
        children
      )}
    </div>
  );
}

function ReviewCard({ review: r }: { review: PublicReview }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 320;
  const date = r.time ? new Date(r.time).toLocaleDateString("en-AU", { month: "long", year: "numeric" }) : "";
  const name = r.authorUrl ? (
    <a href={r.authorUrl} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{r.author}</a>
  ) : r.author;
  return (
    <li className="card flex flex-col p-6">
      <div className="flex items-center gap-3">
        {r.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={r.photoUrl} alt="" width={44} height={44} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="size-11 shrink-0 rounded-full bg-lavender object-cover" />
        ) : (
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-lilac font-display text-lg font-bold text-violet-ink">{r.author.charAt(0).toUpperCase()}</span>
        )}
        <div className="min-w-0">
          <p className="truncate font-display font-semibold text-navy">{name}</p>
          {date && <p className="text-sm text-slate"><time dateTime={r.time}>{date}</time></p>}
        </div>
      </div>
      <Stars value={r.rating} className="mt-4 size-5" label={`Rated ${r.rating} out of 5`} />
      {r.text ? (
        <>
          <p className={`mt-3 whitespace-pre-line leading-relaxed ${long && !open ? "line-clamp-6" : ""}`}>{r.text}</p>
          {long && (
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-2 self-start font-display text-sm font-semibold text-violet underline underline-offset-4">
              {open ? "Show less" : "Read more"}
            </button>
          )}
        </>
      ) : (
        <p className="mt-3 text-sm italic text-slate">Rating only – no written review.</p>
      )}
    </li>
  );
}

/** Five stars, filled to the nearest half. Amber to match Google's star colour. */
function Stars({ value, className = "size-5", label }: { value: number; className?: string; label?: string }) {
  const rounded = Math.round(value * 2) / 2;
  return (
    <span className="flex items-center gap-0.5" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = rounded >= i ? 1 : rounded >= i - 0.5 ? 0.5 : 0;
        return (
          <svg key={i} viewBox="0 0 24 24" className={className} aria-hidden="true">
            <defs><linearGradient id={`h${i}-${fill}`}><stop offset={`${fill * 100}%`} stopColor="#E9A516" /><stop offset={`${fill * 100}%`} stopColor="#D7E2E7" /></linearGradient></defs>
            <path fill={`url(#h${i}-${fill})`} d="M12 2.8l2.83 5.73 6.32.92-4.57 4.46 1.08 6.3L12 17.24l-5.66 2.97 1.08-6.3L2.85 9.45l6.32-.92L12 2.8Z" />
          </svg>
        );
      })}
    </span>
  );
}

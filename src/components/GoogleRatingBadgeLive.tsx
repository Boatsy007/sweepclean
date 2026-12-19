"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { GoogleG } from "./GoogleLogo";
import { RatingStars } from "./RatingStars";
import { loadReviews } from "@/lib/reviewsClient";

/*
 * Hero Google rating badge (browser half). Renders the unrated state in the static HTML, then asks the
 * shared loader for /api/reviews once the page is idle. Only when Google returns status "ok" with a
 * review count above zero does it show Google's own average rating, exact stars and total count –
 * exactly as supplied, nothing rounded up, filtered or stored here. Both states have the same fixed
 * height, so swapping them never moves the page.
 */
type Rated = { rating: number; count: number; source: "gbp" | "places" };

/** invite = the link is the "write a review" link (no reviews-list link configured). */
export function GoogleRatingBadgeLive({ href, invite = false }: { href: string; invite?: boolean }) {
  const [rated, setRated] = useState<Rated | null>(null);

  useEffect(() => {
    let alive = true;
    const go = () => loadReviews().then((d) => {
      if (!alive || !d) return;
      const rating = Number(d.rating), count = Number(d.count);
      if (Number.isFinite(rating) && rating >= 1 && rating <= 5 && Number.isInteger(count) && count > 0) {
        setRated({ rating, count, source: d.source === "places" ? "places" : "gbp" });
      }
    });
    // Wait for the browser to be idle so the badge never competes with the hero's first paint.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (h: number) => void };
    if (w.requestIdleCallback) {
      const h = w.requestIdleCallback(go, { timeout: 2500 });
      return () => { alive = false; w.cancelIdleCallback?.(h); };
    }
    const t = setTimeout(go, 1200);
    return () => { alive = false; clearTimeout(t); };
  }, []);

  const brand = rated?.source === "places" ? "Google Maps" : "Google";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-google-badge={rated ? "rated" : "unrated"}
      className="group flex h-[3.75rem] w-full items-center gap-3 rounded-2xl border border-lilac bg-white/95 py-2 pl-2.5 pr-4 shadow-soft transition-[border-color,box-shadow] hover:border-violet/35 hover:shadow-lift sm:w-auto sm:max-w-full sm:inline-flex"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-lilac">
        <GoogleG className="size-[1.3rem]" />
      </span>
      <span className="flex min-w-0 flex-col justify-center leading-tight">
        {rated ? (
          <>
            <span className="flex items-center gap-2">
              <span className="font-display text-[1.15rem] font-extrabold tabular-nums text-navy">
                <span className="sr-only">Rated </span>{rated.rating.toFixed(1)}<span className="sr-only"> out of 5 from</span>
              </span>
              <RatingStars value={rated.rating} className="size-[1.05rem]" />
            </span>
            <span className="mt-0.5 truncate text-[0.82rem] text-slate">
              {rated.count.toLocaleString("en-AU")} {brand} {rated.count === 1 ? "review" : "reviews"}
            </span>
          </>
        ) : (
          <>
            <span className="truncate font-display text-[0.98rem] font-bold text-navy">Reviews on Google</span>
            <span className="mt-0.5 truncate text-[0.82rem] text-slate">{invite ? "Leave us a Google review" : "Read or leave a review"}</span>
          </>
        )}
      </span>
      <Icon name="arrow" className="ml-auto size-4 shrink-0 text-violet transition-transform group-hover:translate-x-0.5 sm:ml-2" />
      <span className="sr-only"> (opens Google in a new tab)</span>
    </a>
  );
}

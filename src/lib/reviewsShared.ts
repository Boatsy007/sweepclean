import { site } from "./site";

/*
 * Google reviews – types and links shared by the server (src/lib/reviews.ts, /api/reviews) and the
 * browser (GoogleReviewsLive). Nothing in this file is secret: it ships to the browser.
 */

/** One genuine Google review, reduced to what the site displays. */
export type PublicReview = {
  id: string;
  author: string;
  /** Reviewer's Google profile link – Places API only (Google requires it to be shown when provided). */
  authorUrl?: string;
  /** Reviewer's profile photo, as provided by Google (googleusercontent.com only). */
  photoUrl?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO date the review was published (or last edited). */
  time: string;
};

export type ReviewsPayload = {
  /** ok = fetched from Google; unconfigured = no provider set up yet; error = Google unreachable and nothing cached. */
  status: "ok" | "unconfigured" | "error";
  source?: "gbp" | "places";
  /** Overall Google rating and total review count – only when Google supplies them. Never estimated. */
  rating?: number | null;
  count?: number | null;
  reviews: PublicReview[];
  fetchedAt?: string;
};

/** "Read all reviews" and "Write a Google review" links from site.googleBusiness (null = hide the button). */
export function googleReviewLinks(): { read: string | null; write: string | null } {
  const g = site.googleBusiness;
  const id = g.placeId ? encodeURIComponent(g.placeId) : null;
  return {
    read: g.profileUrl ?? (id ? `https://search.google.com/local/reviews?placeid=${id}` : null),
    write: g.reviewUrl ?? (id ? `https://search.google.com/local/writereview?placeid=${id}` : null),
  };
}

/** Number of reviews shown on the page. */
export const REVIEWS_SHOWN = 6;

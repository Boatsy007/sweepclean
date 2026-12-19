import type { ReviewsPayload } from "./reviewsShared";

/*
 * Browser side: ONE request to /api/reviews per page view, shared by the hero rating badge and the
 * reviews section (whichever asks first starts it). /api/reviews is the cached server endpoint –
 * no Google request is made from the browser. Resolves to null unless Google returned status "ok".
 */
let pending: Promise<ReviewsPayload | null> | null = null;

export function loadReviews(): Promise<ReviewsPayload | null> {
  pending ??= fetch("/api/reviews", { signal: AbortSignal.timeout(8000) })
    .then((r) => (r.ok ? r.json() : null))
    .then((j: ReviewsPayload | null) => (j && j.status === "ok" && Array.isArray(j.reviews) ? j : null))
    .catch(() => null);
  return pending;
}

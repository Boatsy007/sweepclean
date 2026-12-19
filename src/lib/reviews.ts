import type { PublicReview, ReviewsPayload } from "./reviewsShared";

/*
 * Google reviews – SERVER ONLY. Imported by src/app/api/reviews/route.ts and nothing else, so the
 * credentials below never reach browser JavaScript. See docs/GOOGLE-REVIEWS.md.
 *
 * Providers (chosen by environment variables, off by default – the site then shows its empty state):
 *
 *  gbp    Google Business Profile API – the owner's own reviews, all of them, no Google Maps billing.
 *         GBP_CLIENT_ID, GBP_CLIENT_SECRET, GBP_REFRESH_TOKEN (OAuth, scope business.manage),
 *         GBP_LOCATION_ID, and for the v4 endpoint GBP_ACCOUNT_ID.
 *         GBP_REVIEWS_API = "v4" (default, mybusiness.googleapis.com) or "v1alpha" (businessprofilereviews).
 *
 *  places Places API (New) Place Details – at most 5 reviews, BILLABLE (Enterprise + Atmosphere SKU),
 *         and Google's terms don't allow caching the review content. Only used when
 *         GOOGLE_REVIEWS_PROVIDER=places is set explicitly, with GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID –
 *         an API key on its own never switches it on. Needs the owner's approval first.
 *
 * Google's Business Profile APIs policies (Content storage) allow keeping limited Content only temporarily
 * (max 30 days), securely and without manipulating or aggregating it – so reviews are held in server
 * memory / the CDN for an hour (a day at most if Google is down) and shown exactly as Google returns them.
 *
 * Failures never reach the page: every call has a timeout, errors return { status: "error" }, and the
 * last good result is served for up to a day if Google is temporarily unavailable (gbp only).
 */

const TIMEOUT_MS = 5000;
const STALE_IF_ERROR_MS = 24 * 60 * 60 * 1000;
const ERROR_RETRY_MS = 5 * 60 * 1000;
const MAX_REVIEWS = 12;

type Env = Record<string, string | undefined>;
type Provider = "gbp" | "places" | "none";

export function reviewsProvider(env: Env = process.env): Provider {
  const explicit = (env.GOOGLE_REVIEWS_PROVIDER || "").trim().toLowerCase();
  const gbpReady = !!(env.GBP_CLIENT_ID && env.GBP_CLIENT_SECRET && env.GBP_REFRESH_TOKEN && env.GBP_LOCATION_ID && (env.GBP_REVIEWS_API === "v1alpha" || env.GBP_ACCOUNT_ID));
  if (explicit === "places") return env.GOOGLE_PLACES_API_KEY && env.GOOGLE_PLACE_ID ? "places" : "none";
  if (explicit === "none" || explicit === "off") return "none";
  return gbpReady ? "gbp" : "none";
}

/** How long a successful result is reused (seconds). Places content isn't cached (Google Maps Platform terms). */
export function cacheSeconds(provider: Provider, env: Env = process.env): number {
  if (provider === "places") return 0;
  const n = Number(env.GOOGLE_REVIEWS_CACHE_SECONDS);
  return Number.isFinite(n) && n >= 0 ? n : 3600;
}

const STARS: Record<string, PublicReview["rating"]> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
const toRating = (v: unknown): PublicReview["rating"] | null => {
  if (typeof v === "string" && STARS[v]) return STARS[v];
  const n = Math.round(Number(v));
  return n >= 1 && n <= 5 ? (n as PublicReview["rating"]) : null;
};
/** Profile photos only from Google's own image hosts. */
const safePhoto = (u: unknown): string | undefined => {
  if (typeof u !== "string") return undefined;
  try {
    const url = new URL(u.startsWith("//") ? `https:${u}` : u);
    return url.protocol === "https:" && /(^|\.)(googleusercontent\.com|ggpht\.com)$/.test(url.hostname) ? url.href : undefined;
  } catch { return undefined; }
};
const safeLink = (u: unknown): string | undefined => {
  if (typeof u !== "string") return undefined;
  try { const url = new URL(u); return url.protocol === "https:" && /(^|\.)google\.[a-z.]+$/.test(url.hostname) ? url.href : undefined; } catch { return undefined; }
};
/** Review text exactly as Google provides it (not shortened, translated or edited – the page clamps long text with "Read more"). */
const textOf = (t: unknown): string => (typeof t === "string" ? t.trim() : "");
const isoOr = (t: unknown) => (typeof t === "string" && !Number.isNaN(Date.parse(t)) ? new Date(t).toISOString() : "");

async function getJson(url: string, init: RequestInit = {}): Promise<Record<string, unknown>> {
  const res = await fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${new URL(url).host}`);
  return (await res.json()) as Record<string, unknown>;
}

/** Google Business Profile reviews (owner OAuth refresh token → short-lived access token). */
async function fetchGbp(env: Env): Promise<ReviewsPayload> {
  const token = await getJson("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: env.GBP_CLIENT_ID!, client_secret: env.GBP_CLIENT_SECRET!, refresh_token: env.GBP_REFRESH_TOKEN!, grant_type: "refresh_token" }),
  });
  const access = typeof token.access_token === "string" ? token.access_token : "";
  if (!access) throw new Error("no access token");
  const loc = env.GBP_LOCATION_ID!.replace(/^.*locations\//, "");
  const acct = (env.GBP_ACCOUNT_ID || "").replace(/^.*accounts\//, "");
  const auth = { headers: { Authorization: `Bearer ${access}` } };
  const order = `orderBy=${encodeURIComponent("updateTime desc")}`;
  const v1alpha = env.GBP_REVIEWS_API === "v1alpha";
  // v4 (mybusiness, accounts.locations.reviews.list) returns averageRating + totalReviewCount with the list.
  // v1alpha (businessprofilereviews, locations.reviews.list) returns totalSize; the average rating comes from
  // locations.getReviewSummary (averageRating, reviewCount). Field names per Google's v4.9 → v1alpha migration guide.
  const [data, summary] = v1alpha
    ? await Promise.all([
        getJson(`https://businessprofilereviews.googleapis.com/v1alpha/locations/${encodeURIComponent(loc)}/reviews?pageSize=50&${order}`, auth),
        getJson(`https://businessprofilereviews.googleapis.com/v1alpha/locations/${encodeURIComponent(loc)}/reviewSummary`, auth),
      ])
    : [await getJson(`https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(acct)}/locations/${encodeURIComponent(loc)}/reviews?pageSize=50&${order}`, auth), null];
  const raw = Array.isArray(data.reviews) ? (data.reviews as Record<string, unknown>[]) : [];
  const reviews: PublicReview[] = [];
  for (const r of raw) {
    const rating = toRating(r.starRating ?? r.rating); // v4: "ONE".."FIVE"; v1alpha: 1..5
    if (!rating) continue;
    const who = (r.reviewer ?? {}) as Record<string, unknown>;
    reviews.push({
      id: String(r.reviewId ?? r.name ?? reviews.length),
      author: who.isAnonymous || typeof who.displayName !== "string" || !who.displayName.trim() ? "A Google user" : who.displayName.trim().slice(0, 80),
      photoUrl: who.isAnonymous ? undefined : safePhoto(who.profilePhotoUri ?? who.profilePhotoUrl),
      rating,
      text: textOf(r.comment),
      time: isoOr(r.createTime ?? r.updateTime),
    });
  }
  const avg = Number(summary ? summary.averageRating : data.averageRating);
  const total = Number(summary ? summary.reviewCount ?? data.totalSize : data.totalReviewCount);
  return finish({ status: "ok", source: "gbp", rating: Number.isFinite(avg) && avg > 0 ? Math.round(avg * 10) / 10 : null, count: Number.isFinite(total) ? total : reviews.length, reviews });
}

/** Places API (New) Place Details – billable; at most 5 reviews; author attribution must be shown. */
async function fetchPlaces(env: Env): Promise<ReviewsPayload> {
  const data = await getJson(`https://places.googleapis.com/v1/places/${encodeURIComponent(env.GOOGLE_PLACE_ID!)}`, {
    headers: { "X-Goog-Api-Key": env.GOOGLE_PLACES_API_KEY!, "X-Goog-FieldMask": "rating,userRatingCount,reviews" },
  });
  const raw = Array.isArray(data.reviews) ? (data.reviews as Record<string, unknown>[]) : [];
  const reviews: PublicReview[] = [];
  for (const r of raw) {
    const rating = toRating(r.rating);
    if (!rating) continue;
    const a = (r.authorAttribution ?? {}) as Record<string, unknown>;
    const text = ((r.originalText ?? r.text ?? {}) as Record<string, unknown>).text;
    reviews.push({
      id: String(r.name ?? reviews.length),
      author: typeof a.displayName === "string" && a.displayName.trim() ? a.displayName.trim().slice(0, 80) : "A Google user",
      authorUrl: safeLink(a.uri),
      photoUrl: safePhoto(a.photoUri),
      rating,
      text: textOf(text),
      time: isoOr(r.publishTime),
    });
  }
  const avg = Number(data.rating);
  const total = Number(data.userRatingCount);
  return finish({ status: "ok", source: "places", rating: Number.isFinite(avg) && avg > 0 ? avg : null, count: Number.isFinite(total) ? total : reviews.length, reviews });
}

/** Newest first, capped. No filtering by star rating – every genuine review is eligible to be shown. */
function finish(p: ReviewsPayload): ReviewsPayload {
  p.reviews.sort((a, b) => (b.time || "").localeCompare(a.time || ""));
  p.reviews = p.reviews.slice(0, MAX_REVIEWS);
  if (!p.count) p.rating = null; // no reviews → never show a rating
  p.fetchedAt = new Date().toISOString();
  return p;
}

let cache: { at: number; ok: boolean; data: ReviewsPayload } | null = null;
let lastGood: { at: number; data: ReviewsPayload } | null = null;
let inflight: Promise<ReviewsPayload> | null = null;

/** Reviews for /api/reviews, plus how long browsers/CDN may keep the response (seconds; 0 = don't store). */
export async function getReviews(env: Env = process.env): Promise<{ data: ReviewsPayload; maxAge: number }> {
  const provider = reviewsProvider(env);
  if (provider === "none") return { data: { status: "unconfigured", reviews: [] }, maxAge: 3600 };
  const ttl = cacheSeconds(provider, env);
  const now = Date.now();
  if (cache && (cache.ok ? now - cache.at < ttl * 1000 : now - cache.at < ERROR_RETRY_MS)) {
    return { data: cache.data, maxAge: cache.ok ? ttl : 300 };
  }
  inflight ??= (provider === "gbp" ? fetchGbp(env) : fetchPlaces(env)).finally(() => { inflight = null; });
  try {
    const data = await inflight;
    if (ttl > 0) { cache = { at: now, ok: true, data }; lastGood = { at: now, data }; }
    return { data, maxAge: ttl };
  } catch (e) {
    console.error("[reviews] Google request failed:", e instanceof Error ? e.message : "unknown error");
    if (lastGood && now - lastGood.at < STALE_IF_ERROR_MS) return { data: lastGood.data, maxAge: 300 };
    const data: ReviewsPayload = { status: "error", reviews: [] };
    if (provider === "gbp") cache = { at: now, ok: false, data };
    return { data, maxAge: provider === "places" ? 0 : 300 };
  }
}

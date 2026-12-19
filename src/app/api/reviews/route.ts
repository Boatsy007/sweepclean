import { NextResponse } from "next/server";
import { getReviews } from "@/lib/reviews";

/*
 * GET /api/reviews – genuine Google reviews for the GoogleReviews section, fetched server-side
 * (credentials never reach the browser). Public review data only. Cached at the CDN for the provider's
 * refresh interval (Google Business Profile: 1 hour, then served stale while it refreshes in the
 * background); Places API results are not stored. /api/ is disallowed in robots.txt and this response is
 * noindex. Always answers 200 with a status, so a Google outage can never break a page.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  let result;
  try {
    result = await getReviews();
  } catch {
    result = { data: { status: "error" as const, reviews: [] }, maxAge: 300 };
  }
  const cacheControl = result.maxAge > 0
    ? `public, max-age=300, s-maxage=${result.maxAge}, stale-while-revalidate=86400, stale-if-error=86400`
    : "private, no-store";
  return NextResponse.json(result.data, { headers: { "Cache-Control": cacheControl, "X-Robots-Tag": "noindex" } });
}

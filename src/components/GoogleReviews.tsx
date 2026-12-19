import { Icon } from "./Icon";
import { GoogleReviewsLive } from "./GoogleReviewsLive";
import { googleReviewLinks } from "@/lib/reviewsShared";

/*
 * Google reviews section – reusable (homepage now; a reviews page later).
 *
 * Static HTML: a compact "review us on Google" invitation that never depends on the Google API and
 * never waits for it. GoogleReviewsLive fetches /api/reviews in the browser when the section comes near
 * the screen and, only if Google returns genuine reviews, expands into the full reviews section
 * (rating, count and review cards). No review structured data is added (no self-serving review stars).
 */
export function GoogleReviews({ id = "reviews", className = "" }: { id?: string; className?: string }) {
  const links = googleReviewLinks();
  const headingId = `${id}-h`;
  return (
    <section id={id} className={`container-x scroll-mt-24 py-16 sm:py-20 ${className}`} aria-labelledby={headingId}>
      <GoogleReviewsLive headingId={headingId} links={links}>
        {/* Compact invitation (zero reviews, not configured, or Google unavailable). Never shows a rating or count. */}
        <div className="card flex flex-col gap-5 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lilac text-violet-ink">
              <Icon name="chat" className="size-6" />
            </span>
            <div>
              <h2 id={headingId} className="text-2xl font-extrabold sm:text-[1.75rem]">Reviews on Google</h2>
              <p className="mt-1.5 max-w-xl leading-relaxed">Had a clean with Swept? We&apos;d love to hear how it went – a short Google review helps other local households choose with confidence.</p>
            </div>
          </div>
          {(links.write || links.read) && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:shrink-0 md:justify-end">
              {links.write && (
                <a href={links.write} target="_blank" rel="noopener noreferrer" className="btn-outline !min-h-12 whitespace-nowrap !px-5">
                  Write a Google review<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {links.read && (
                <a href={links.read} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 whitespace-nowrap font-display font-semibold text-violet underline decoration-violet/40 underline-offset-4 hover:decoration-violet">
                  Read all reviews<span className="sr-only"> on Google (opens in a new tab)</span> <Icon name="arrow" className="size-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </GoogleReviewsLive>
    </section>
  );
}

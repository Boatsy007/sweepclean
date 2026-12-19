import { Icon } from "./Icon";
import { GoogleReviewsLive } from "./GoogleReviewsLive";
import { googleReviewLinks } from "@/lib/reviewsShared";

/*
 * Google reviews section – reusable (homepage now; a reviews page later).
 *
 * The section is static HTML: it never waits for Google, so it can't slow down or break the page.
 * GoogleReviewsLive fetches /api/reviews in the browser when the section comes near the screen and,
 * if Google returns genuine reviews, shows them in place of the empty state below.
 * No review structured data is added (no self-serving review stars).
 */
export function GoogleReviews({ id = "reviews", className = "" }: { id?: string; className?: string }) {
  const links = googleReviewLinks();
  const headingId = `${id}-h`;
  return (
    <section id={id} className={`container-x scroll-mt-24 py-16 sm:py-20 ${className}`} aria-labelledby={headingId}>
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

      <GoogleReviewsLive>
        {/* Empty state: true whether or not reviews exist yet – it never shows a rating or a count. */}
        <div className="card mt-10 flex flex-col items-center px-6 py-12 text-center sm:px-10">
          <span className="grid size-14 place-items-center rounded-2xl bg-lilac text-violet-ink">
            <Icon name="chat" className="size-7" />
          </span>
          <h3 className="mt-5 text-2xl font-extrabold">We&apos;d love to hear how your clean went</h3>
          <p className="mt-3 max-w-xl leading-relaxed">
            Reviews from our Google Business Profile appear here as they&apos;re published. If we&apos;ve cleaned for you, a short Google review helps other households choose with confidence.
          </p>
          {links.write && (
            <a href={links.write} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 !min-h-12 !px-6">
              Write a Google review<span className="sr-only"> (opens in a new tab)</span> <Icon name="arrow" className="size-4" />
            </a>
          )}
        </div>
      </GoogleReviewsLive>
    </section>
  );
}

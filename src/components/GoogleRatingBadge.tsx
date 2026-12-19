import { GoogleRatingBadgeLive } from "./GoogleRatingBadgeLive";
import { googleReviewLinks } from "@/lib/reviewsShared";

/*
 * Google rating badge for the homepage hero. Shown only when a Business Profile link is configured
 * (site.googleBusiness) – otherwise nothing is rendered and no request is made. It links to the
 * profile's reviews (placeId / profileUrl) or, if only the "Ask for reviews" link is set, to that.
 * It shows a quiet "Reviews on Google" state until Google returns genuine reviews, then Google's
 * average rating, stars and review count. No review or rating structured data is added.
 */
export function GoogleRatingBadge({ className = "" }: { className?: string }) {
  const { read, write } = googleReviewLinks();
  const href = read ?? write;
  if (!href) return null;
  return (
    <div className={className}>
      <GoogleRatingBadgeLive href={href} invite={!read} />
    </div>
  );
}

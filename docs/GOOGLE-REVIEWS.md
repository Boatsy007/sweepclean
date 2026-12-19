# Google reviews on the website

The homepage has a **Reviews on Google** section (`src/components/GoogleReviews.tsx`, reusable on any page). It shows genuine reviews from Swept's Google Business Profile, newest first, with the reviewer's name, photo (when Google provides one), star rating, date and text, plus the overall Google rating and review count. New reviews appear automatically, with no code changes.

The homepage hero also has a **Google rating badge** under the "Get a free quote" button (`src/components/GoogleRatingBadge.tsx`). Once Google returns genuine reviews it shows Google's average rating (one decimal, e.g. 5.0 or 4.3), stars filled to that exact value, and the total review count, with Google's "G" mark and the word "Google". Until then it shows "Reviews on Google – Leave us a Google review" with no number or stars. It links to the profile's reviews (Place ID / `profileUrl`) or, if only the review link is set, to that. With no Google link configured it isn't rendered at all.

Until a Google connection is configured, or whenever Google is unavailable, it shows an empty state. That state never shows a rating, stars or a count, and it stays true whether or not reviews exist.

## How it works

| Part | What it does |
| --- | --- |
| `src/components/GoogleReviews.tsx` | Static section: heading, the "Read all reviews" / "Write a Google review" buttons, and the empty state. It's part of the static page, so it never waits for Google. |
| `src/components/GoogleReviewsLive.tsx` | Small browser component. When the section is within about 1,200px of the screen, it fetches `/api/reviews` once. If there are reviews, they replace the empty state. No third-party scripts. |
| `src/app/api/reviews/route.ts` | Server endpoint. It returns public review data only and always answers 200 with a `status`. It's CDN-cached, `noindex`, and `/api/` is disallowed in robots.txt. |
| `src/lib/reviews.ts` | **Server only.** Talks to Google using the credentials in environment variables. Every call times out after 5 seconds. Errors are cached for 5 minutes so Google is never hammered, and the last good reviews are served for up to 24 hours if Google fails. |
| `src/components/GoogleRatingBadge.tsx` + `GoogleRatingBadgeLive.tsx` | Hero badge. The unrated state is in the static HTML at the same fixed height as the rated state (no layout shift). It asks for the reviews once the browser is idle. |
| `src/lib/reviewsClient.ts` | Browser loader: one `/api/reviews` request per page view, shared by the badge and the section. |
| `src/lib/reviewsShared.ts` | Types, and the button links built from `site.googleBusiness`. Nothing secret. |
| `site.googleBusiness` in `src/lib/site.ts` | The Place ID or the exact links for the two buttons. These are public links, not credentials. |

**Not added, deliberately:**
- No `Review` or `AggregateRating` structured data. Google doesn't show review stars for a business's reviews of itself, and marking them up is against its guidelines.
- No filtering by star rating. Every genuine review is eligible to be shown, so the section isn't a cherry-picked selection.

## Step 1 – buttons (no API needed)

**Current set-up:** `reviewUrl` is Swept's "Ask for reviews" link, `https://g.page/r/CR7NNzK52ulNEAI/review` (supplied by the owner). It powers the "Write a Google review" button and the hero badge link, with no API involved. "Read all reviews" stays hidden until `placeId` or `profileUrl` is added – adding one also points the hero badge at the reviews list.

Set **one** of these in `site.googleBusiness`:

- `placeId`: the Business Profile's Place ID. Find it with Google's Place ID Finder by searching "Swept Cleaning". Both buttons are then built automatically:
  - read: `https://search.google.com/local/reviews?placeid=…`
  - write: `https://search.google.com/local/writereview?placeid=…`
- `reviewUrl` and `profileUrl`: the exact links.
  - `reviewUrl` is the **Ask for reviews** share link in the Business Profile (`https://g.page/r/…/review`).
  - `profileUrl` is the profile on Google Maps.

## Step 2 – automatic reviews: Google Business Profile API (recommended; no Maps billing)

**Requirements (Google's Prerequisites page, updated 9 Dec 2026):**
- a Business Profile that is **verified and active for 60+ days**, with this website listed on it;
- a Google Cloud project and an **Organization** account;
- approved API access – apply from an email that is an owner or manager of the Business Profile. The project's quota is **0 QPM until approved** and 300 QPM once approved.

1. In Google Cloud, create a project. Enable the **My Business Account Management API**, **My Business Business Information API** and the reviews API: the legacy **Google My Business API** (v4) or the newer **Business Profile Reviews API** (`businessprofilereviews.googleapis.com`, v1alpha).
2. Request access with Google's **Business Profile API access request form**, choosing "Application for Basic API Access". Include the Cloud project number. Until it's approved, the project's quota is 0 and nothing will load.
3. Create an **OAuth client** of type Web application. Sign in once as the Business Profile owner or a manager, with the scope `https://www.googleapis.com/auth/business.manage`, and keep the **refresh token**. Restrict the OAuth client to this use and don't share it.
4. Find the **account ID** and **location ID**, using the Account Management and Business Information APIs.
5. In **Vercel → Settings → Environment Variables (Production only)**, add:
   - `GBP_CLIENT_ID`, `GBP_CLIENT_SECRET`, `GBP_REFRESH_TOKEN`
   - `GBP_ACCOUNT_ID` (needed for v4), `GBP_LOCATION_ID`
   - optional: `GBP_REVIEWS_API=v1alpha` to use the newer Business Profile Reviews API. v4 is the default: Google says the v4.9 review methods "remain available" with no deprecation announced, while v1alpha is an **alpha** channel that "can still change". With v1alpha the total comes from `totalSize` and the average from `locations.getReviewSummary`.
   - optional: `GOOGLE_REVIEWS_CACHE_SECONDS`, the refresh interval in seconds (default 3600)

   Never add them as `NEXT_PUBLIC_…` variables, because those would be sent to the browser.
6. Redeploy, then open `/api/reviews`. It should show `"status":"ok"` and `"source":"gbp"`. With zero reviews you'll see `"count":0`, and the site keeps the empty state.

**Cost:** Google's Business Profile API docs list no usage charges (unlike the Places API). Google's setup page says to enable billing "if prompted" – if Cloud asks for billing to enable these APIs, check with the owner before adding it.

**Google's content rules we follow (Business Profile APIs policies, updated 9 Dec 2026):**
- Content may be stored only temporarily (**30 days at most**), securely, and **not manipulated or aggregated**. The site keeps reviews in server memory and the CDN for an hour (up to a day if Google is down), and shows the reviewer name, stars, date and text exactly as Google returns them – no editing, shortening, translating or filtering by star rating. Long reviews are clamped visually with "Read more"; the full text is always there.
- Attribution and Google brand features must be shown as provided: each review shows the reviewer's name (or "A Google user" when Google marks it anonymous), and the section says "Reviews and ratings from Google".
- The section must not imitate the Business Profile interface or suggest a partnership with Google – it uses the site's own design and wording.
- Credentials must be kept secure: they live only in server-side environment variables.

## Fallback – Places API (New) (billable; needs the owner's approval)

Only use this if Business Profile API access is refused.

**Limits and terms:**
- Returns at most **5** reviews, chosen by Google.
- Billed under the **Place Details Enterprise + Atmosphere** SKU: 1,000 free calls a month, then US$25 per 1,000 (Google Maps Platform price list, updated 16 Dec 2026; check it again before enabling).
- Requires a billing account.
- Google's terms don't allow storing or caching the review content (only the Place ID may be stored). So every visitor who scrolls to the section makes one billed call.
- The reviewer's name, and their profile link and photo when provided, must be shown with each review. The code does this.
- Without a Google Map, a **Google Maps** attribution must be shown (logo preferred, the text "Google Maps" where space is limited). The code shows "Reviews and ratings from Google Maps" for this source. Adding the official logo instead would be a design change for the owner to approve.
- The site must have public Terms of Use and a Privacy Policy that incorporate Google's Terms of Service and Privacy Policy – check this before enabling.

**Set up:**
- `GOOGLE_REVIEWS_PROVIDER=places`, `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID`.
- An API key on its own never switches this on.
- Restrict the key to the Places API (New) and set a daily quota cap in Google Cloud so costs can't run away.

## Turning it off

Remove the variables, or set `GOOGLE_REVIEWS_PROVIDER=off`. The section goes back to the empty state. To remove the section from the homepage entirely, delete `<GoogleReviews … />` from `src/app/page.tsx`.

## Tests

`npm run test:reviews` (also part of `npm run test:all`) runs the built site against a **simulated** Google (`scripts/lib/google-mock-preload.cjs`). It covers:
- not configured;
- an API key alone;
- Business Profile with reviews (v4 and v1alpha), zero reviews, errors, timeouts, and the last good reviews served when Google fails;
- the Places API;
- HTML in review text, translated reviews, anonymous reviewers and photo hosts;
- no credentials in browser bundles;
- no review structured data.

It doesn't prove a real Google connection. That's checked once the owner's credentials are added (step 2.6).

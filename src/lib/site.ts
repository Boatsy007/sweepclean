/**
 * Swept – business facts.
 *
 * Every public claim the site makes about the business lives here so it can be
 * checked in one place. Anything set to `null` is simply not rendered – the site
 * never shows a placeholder phone number, ABN, rating or guarantee.
 *
 * Before launch, review docs/LAUNCH-CHECKLIST.md.
 */

import { isIndexable, resolveSiteOrigin } from "./siteConfig";

/** Swept's Facebook page. Shown as a Facebook button (footer, contact page) and listed in `profiles`. */
const facebook = "https://www.facebook.com/sweptcleans";

export const site = {
  name: "Swept",
  /** Registered business name (ABR). Shown in the footer and privacy policy, and as legalName in structured data. */
  legalName: "Swept Residential and Commercial Cleaning" as string | null,
  tagline: "House cleaning in Brisbane, Logan and the Gold Coast",
  description:
    "Regular, deep, bond, Airbnb, carpet and commercial cleaning across Brisbane, Logan, the Gold Coast and Tweed Heads. Get a written quote online in about two minutes.",

  /** Contact details. Leave null until real – the UI hides anything that is null. */
  phone: "0468 279 378" as string | null, // display format
  /** Memorable version of the phone number, shown smaller underneath it wherever the number is displayed (0468 2 SWEPT = 0468 279 378). */
  phoneWord: "0468 2 SWEPT" as string | null,
  email: "hey@sweptcleans.com.au" as string | null,
  abn: "80 230 927 825" as string | null, // display format; structured data uses the 11 digits

  /** Hours you answer enquiries (shown on contact surfaces + schema). */
  responseHours: "Monday to Saturday, 7am–6pm (AEST)",
  /** Same hours in machine-readable form for structured data. */
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:00", closes: "18:00" },
  /**
   * Official profiles, e.g. Google Business Profile, Facebook, Instagram, LinkedIn.
   * Add each one as it goes live – these feed `sameAs` in structured data, which
   * helps Google and AI assistants connect the profiles to this site.
   */
  profiles: [facebook] as string[],
  /** Facebook page URL – rendered by FacebookLink. Set to null to hide the button. */
  facebook: facebook as string | null,
  /**
   * Google Business Profile links for the Google reviews section (src/components/GoogleReviews.tsx).
   * Set `placeId` (Business Profile → Place ID, or Google's Place ID Finder) and both buttons work:
   * "Read all reviews" and "Write a Google review". Or paste the exact links instead:
   * `reviewUrl` = the "Ask for reviews" share link from your Business Profile (g.page/r/…/review),
   * `profileUrl` = your Business Profile on Google Maps. Leave all three null to hide the buttons.
   * These are public links, not credentials. Review data itself is fetched server-side (src/lib/reviews.ts).
   */
  googleBusiness: {
    placeId: null as string | null,
    /** Swept's official "Ask for reviews" link from the Business Profile (supplied by the owner). */
    reviewUrl: "https://g.page/r/CR7NNzK52ulNEAI/review" as string | null,
    profileUrl: null as string | null,
  },
  /** How quickly you reply to a quote request. Only promise what you can keep. */
  quoteResponse: "within one business day",
  /**
   * The owner-approved reply wording (22 Dec 2026). The one-hour figure is an aim, not a guarantee –
   * always show it with the "up to one business day" allowance. Use this sentence verbatim wherever
   * the site describes how quickly Swept responds.
   */
  responseStatement: "We aim to respond within 1 hour during business hours. Please allow up to one business day.",

  /** Set to true only once a current public liability policy is in place. */
  insured: true,
  /** Set to true only if every cleaner holds a current police check. */
  policeChecked: true,

  /**
   * Operating commitments shown on the site. These are promises, not marketing:
   * remove any you won't honour every single time.
   */
  commitments: [
    {
      title: "A written quote before anything is booked",
      body: "You'll know the price, what's included and how long we expect to take before you say yes.",
    },
    {
      title: "No lock-in contracts",
      body: "Regular cleans run visit to visit. Pause, change frequency or stop whenever you need to.",
    },
    {
      title: "The same checklist, every visit",
      body: "Every clean follows a written room-by-room checklist, so you know exactly what to expect.",
    },
    {
      title: "Tell us what matters most",
      body: "Note your priorities once – the oven, the pet hair, the shower screen – and we keep them on your file.",
    },
  ],

  /**
   * The Swept Promise – Swept's service guarantee, shown across the site.
   * This is a commitment to customers: only change it if the way you handle
   * re-cleans changes too. Keep the ACL note – the promise must never read as
   * limiting customers' statutory rights.
   */
  promise: {
    name: "The Swept Promise",
    tagline: "A clean you can count on.",
    body: "If something we've agreed to clean isn't done right, let us know by the end of the next business day. We'll come back and put it right at no extra charge.",
    path: "/swept-promise",
    steps: [
      {
        title: "Every clean follows an agreed checklist",
        body: "Before your first clean we agree exactly what's included, room by room or area by area. That checklist is what we clean – and what we hold ourselves to.",
      },
      {
        title: "Tell us by the end of the next business day",
        body: "If an agreed task was missed or not done properly, contact us by the end of the next business day. Let us know what needs attention – a quick photo helps.",
      },
      {
        title: "We come back and put it right",
        body: "We'll arrange a time to return and re-clean the affected area, at no extra charge.",
      },
      {
        title: "Management reviews anything unresolved",
        body: "If you're still not happy, a member of our management team personally reviews your concern and works through it with you.",
      },
    ],
    acl: "The Swept Promise is in addition to your rights under the Australian Consumer Law and does not limit those rights.",
  },

  /** Optional incentive for recurring bookings, e.g. "10% off every regular clean". null = hidden. */
  recurringOffer: null as string | null,
} as const;

/** The canonical production origin (no trailing slash), e.g. "https://sweptcleans.com.au". See siteConfig.ts. */
const ORIGIN = resolveSiteOrigin();

export function siteUrl(): string {
  return ORIGIN;
}

/**
 * Absolute canonical URL for an internal path: one leading slash, no duplicate slashes,
 * no trailing slash (except the homepage "/"), path segments URL-encoded once.
 * Query strings and fragments are kept as given. Absolute URLs are returned unchanged.
 */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const cut = path.search(/[?#]/);
  const [rawPath, suffix] = cut === -1 ? [path, ""] : [path.slice(0, cut), path.slice(cut)];
  let p = ("/" + rawPath).replace(/\/{2,}/g, "/");
  if (p.length > 1) p = p.replace(/\/+$/, "");
  p = p.split("/").map((seg) => encodeURIComponent(safeDecode(seg))).join("/");
  return `${ORIGIN}${p}${suffix}`;
}

function safeDecode(s: string) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/** Whether this deployment may be indexed (production only). See siteConfig.ts. */
export const indexable = isIndexable();

/** Short trust label built from the insured / police-check flags. null = show nothing. */
export function trustLabel(): string | null {
  if (site.insured && site.policeChecked) return "Insured & police-checked";
  if (site.insured) return "Fully insured";
  if (site.policeChecked) return "Police-checked cleaners";
  return null;
}

export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("0") ? "+61" + digits.slice(1) : digits}`;
}

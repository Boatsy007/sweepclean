import { DEFAULT_LEAD_CLEANING_TYPE, leadCleaningTypeBy } from "./quote";

/**
 * Swept's forms in Easywork. Each address is the one in that form's "Copy code". They are public by design (every
 * visitor's browser loads them) and only our own website may show them in a page. If a link is ever reset in
 * Easywork, put the new address here. While an address is empty, the page shows the website's own form.
 */
/** "Customer enquiry", on /quote. */
export const EASYWORK_QUOTE_FORM = "https://forms.easywork.au/embed/vC6KumH6Hfa4NGVgKoc_Mg";
/** The compact quote form in the homepage and suburb page hero cards. Not made in Easywork yet. */
export const EASYWORK_HERO_FORM: string = "";
/** "Request a call back", on /contact and /quote. Not made in Easywork yet. */
export const EASYWORK_CALLBACK_FORM: string = "";

/*
 * The way back to the website's own form, one switch per area: set the variable to "website" in Vercel and redeploy.
 * /quote has its own, NEXT_PUBLIC_QUOTE_FORM=website (src/components/QuotePageForm.tsx).
 */
export const HERO_FRAME = process.env.NEXT_PUBLIC_HERO_FORM === "website" ? "" : EASYWORK_HERO_FORM;
export const CALLBACK_FRAME = process.env.NEXT_PUBLIC_CALLBACK_FORM === "website" ? "" : EASYWORK_CALLBACK_FORM;

/**
 * Room kept for a frame until the form says how tall it is, so the page doesn't jump. These are the heights of the
 * website's own fields, tick box and button by window width, which the Easywork forms are to match; in the hero, less
 * the NDIS line under the frame (28px on one line, 48px on two), so the card is no taller than with our own fields.
 * Measure the real Easywork forms once they exist and put their heights here.
 *
 *   window width    hero (+ NDIS line)    call back
 *   under 360px     602px (+48)           617px
 *   360–459px       602px (+48)           597px
 *   460–639px       622px (+28)           597px
 *   640–1023px      341px (+28)           412px
 *   1024–1099px     602px (+48)           430px   (the hero card is too narrow for two columns up to 1151px)
 *   1100–1151px     622px (+28)           430px
 *   1152–1279px     362px (+28)           430px
 *   1280px and up   362px (+28)           412px
 */
export const FRAME_HEIGHT = {
  hero: "h-[602px] min-[28.75rem]:h-[622px] sm:h-[341px] lg:h-[602px] min-[68.75rem]:h-[622px] min-[72rem]:h-[362px]",
  callback: "h-[617px] min-[360px]:h-[597px] sm:h-[412px] lg:h-[430px] xl:h-[412px]",
};

/** An option's name as Easywork reads it: lower case, everything else to single hyphens. */
const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Opening answers for a form, after the "#" of its address: the cleaning type and the suburb, never anything else.
 * NDIS is not sent: the Easywork forms have no such choice (NDIS links open the website's own forms).
 */
export function openingAnswers({ cleaningType, suburb }: { cleaningType?: string; suburb?: string }) {
  const answers: string[] = [];
  const type = cleaningType === "ndis_home_care" ? undefined : leadCleaningTypeBy(cleaningType);
  if (type) answers.push(`service=${slug(type.label)}`);
  if (suburb) answers.push(`suburb=${encodeURIComponent(suburb.slice(0, 80))}`);
  return answers.length ? `#${answers.join("&")}` : "";
}

/** The same from the page's own address (?service=, ?type=commercial, ?suburb=), read as LeadQuoteForm reads it. */
export function openingFromAddress() {
  const q = new URLSearchParams(window.location.search);
  const cleaningType = DEFAULT_LEAD_CLEANING_TYPE[q.get("service") ?? ""] ?? (q.get("type") === "commercial" ? "commercial" : undefined);
  return openingAnswers({ cleaningType, suburb: q.get("suburb") ?? undefined });
}

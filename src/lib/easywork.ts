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
 * website's own fields, tick box and button by window width, which the Easywork forms are to match. Measure the real
 * Easywork forms once they exist and put their heights here.
 *
 *   window width    hero    call back
 *   under 360px     650px   617px
 *   360–639px       650px   597px
 *   640–1023px      369px   412px
 *   1024–1151px     650px   430px   (the hero card is too narrow for two columns here)
 *   1152–1279px     390px   430px
 *   1280px and up   390px   412px
 */
export const FRAME_HEIGHT = {
  hero: "h-[650px] sm:h-[369px] lg:h-[650px] min-[72rem]:h-[390px]",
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

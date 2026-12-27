import { DEFAULT_LEAD_CLEANING_TYPE, leadCleaningTypeBy } from "./quote";

/**
 * Swept's forms in Easywork. Each address is the one in that form's "Copy code". They are public by design (every
 * visitor's browser loads them) and only our own website may show them in a page. If a link is ever reset in
 * Easywork, put the new address here. While an address is empty, the page shows the website's own form.
 */
/**
 * "Customer enquiry, new layout", on /quote. The one before it, "Customer enquiry", stays open in Easywork as a way back:
 * https://forms.easywork.au/embed/vC6KumH6Hfa4NGVgKoc_Mg
 */
export const EASYWORK_QUOTE_FORM = "https://forms.easywork.au/embed/1PEmLlqCDEdcCmlcRIZF1A";
/** The compact quote form in the homepage and suburb page hero cards. */
export const EASYWORK_HERO_FORM: string = "https://forms.easywork.au/embed/eBx4A2JHxlhp20p4OywDwg";
/** "Request a call back", on /contact and /quote. */
export const EASYWORK_CALLBACK_FORM: string = "https://forms.easywork.au/embed/w7-bPO9Aklx2-LPR4dnZxw";

/*
 * The way back to the website's own form, one switch per area: set the variable to "website" in Vercel and redeploy.
 * /quote has its own, NEXT_PUBLIC_QUOTE_FORM=website (src/components/QuotePageForm.tsx).
 */
export const HERO_FRAME = process.env.NEXT_PUBLIC_HERO_FORM === "website" ? "" : EASYWORK_HERO_FORM;
export const CALLBACK_FRAME = process.env.NEXT_PUBLIC_CALLBACK_FORM === "website" ? "" : EASYWORK_CALLBACK_FORM;

/**
 * Room kept for a frame until the form says how tall it is, so the page doesn't jump: the heights of the Easywork
 * forms by the width of the frame itself (its box is the container), measured with a mouse on 27 December 2026.
 * With a finger they are up to 34px taller. After a change to a form's questions, words or sizes, measure again.
 */
export type FormKind = "hero" | "callback" | "quote";
export const FRAME_HEIGHT: Record<FormKind, string> = {
  hero: "h-[585px] @min-[280px]:h-[569px] @min-[352px]:h-[412px] @min-[370px]:h-[387px] @min-[415px]:h-[371px] @min-[480px]:h-[356px]",
  callback: "h-[614px] @min-[300px]:h-[562px] @min-[340px]:h-[546px] @min-[362px]:h-[444px] @min-[440px]:h-[428px] @min-[740px]:h-[412px]",
  quote: "h-[1167px] @min-[328px]:h-[1123px] @min-[350px]:h-[1071px] @min-[380px]:h-[1054px] @min-[420px]:h-[833px] @min-[460px]:h-[817px] @min-[500px]:h-[799px] @min-[540px]:h-[770px] @min-[600px]:h-[750px] @min-[744px]:h-[721px]",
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
  if (suburb) answers.push(`suburb=${encodeURIComponent(Array.from(suburb).slice(0, 80).join(""))}`);
  return answers.length ? `#${answers.join("&")}` : "";
}

/** The same from the page's own address (?service=, ?type=commercial, ?suburb=), read as LeadQuoteForm reads it. */
export function openingFromAddress() {
  const q = new URLSearchParams(window.location.search);
  const cleaningType = DEFAULT_LEAD_CLEANING_TYPE[q.get("service") ?? ""] ?? (q.get("type") === "commercial" ? "commercial" : undefined);
  return openingAnswers({ cleaningType, suburb: q.get("suburb") ?? undefined });
}

import { Suspense } from "react";
import { EasyworkQuoteForm } from "@/components/EasyworkQuoteForm";
import { LeadQuoteForm } from "@/components/LeadQuoteForm";
import { QuoteForm } from "@/components/QuoteForm";
import { EASYWORK_CALLBACK_FORM, EASYWORK_HERO_FORM } from "@/lib/easywork";
import { pageMeta } from "@/lib/seo";

/*
 * TEMPORARY, unlisted test page for Swept's three form areas in Easywork. Nothing links here: keep it out of the
 * menu, footer, sitemap, llms.txt and robots.txt (search engines must be able to read its noindex). It isn't secret.
 * To remove it, delete this folder (the `testForm` and `counted` props of the form components can then go too).
 *
 * To try a new form before the live pages show it, set EASYWORK_TEST_HERO_FORM / EASYWORK_TEST_CALLBACK_FORM in
 * Vercel to the address from Easywork's "Copy code" and redeploy. Enquiries sent here through an Easywork form are
 * real enquiries in Easywork, but are not counted as conversions. Where there is no address yet, the website's own
 * form shows: that one sends and counts as it does everywhere else.
 */
const HERO = process.env.EASYWORK_TEST_HERO_FORM?.trim() ?? "";
const CALLBACK = process.env.EASYWORK_TEST_CALLBACK_FORM?.trim() ?? "";

export const metadata = {
  ...pageMeta({
    title: "Form Test | Swept Cleaning",
    description: "A temporary page for testing Swept Cleaning's enquiry forms.",
    path: "/easywork-form-test",
    noindex: true,
  }),
  robots: { index: false, follow: false },
};

export default function EasyworkFormTestPage() {
  const note = (address: string) => (address ? "Easywork form" : "No Easywork address yet: the website's own form");
  return (
    <section className="bg-gradient-to-b from-white to-lavender/70">
      {/* This page only: the phone call bar would cover part of the forms. */}
      <style>{"[data-mobile-cta-bar]{display:none}"}</style>
      <div className="container-x space-y-12 pb-20 pt-8 lg:pt-12">
        <h1 className="text-3xl font-extrabold">Form test (temporary)</h1>
        <div>
          <p className="mb-4">1. Hero card. {note(HERO || EASYWORK_HERO_FORM)}</p>
          <div className="max-w-[486px]"><LeadQuoteForm variant="hero" testForm={HERO} /></div>
        </div>
        <div>
          <p className="mb-4">2. Call back. {note(CALLBACK || EASYWORK_CALLBACK_FORM)}</p>
          <div className="max-w-[620px]">
            <Suspense fallback={null}><QuoteForm initialMode="callback" testForm={CALLBACK} /></Suspense>
          </div>
        </div>
        <div className="max-w-[720px]">
          <p className="mb-4">3. Quote form, as on /quote.</p>
          <EasyworkQuoteForm location="quote_page" counted={false} />
        </div>
      </div>
    </section>
  );
}

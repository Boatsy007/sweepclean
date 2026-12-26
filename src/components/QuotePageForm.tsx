"use client";

import { Suspense, useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { site, telHref } from "@/lib/site";
import { EasyworkQuoteForm } from "./EasyworkQuoteForm";
import { LeadQuoteForm } from "./LeadQuoteForm";
import { QuoteForm } from "./QuoteForm";

/**
 * /quote: Swept's quote form in Easywork, with the quick call-back option underneath ("Rather talk it through?").
 * The call-back form is the same one as on /contact. ?mode=callback opens it directly.
 *
 * Our own six-field form (LeadQuoteForm, still on the homepage and the suburb pages) stays one press away, for
 * anyone who can't see the form from Easywork. To put it back in first place at once: set
 * NEXT_PUBLIC_QUOTE_FORM=website in Vercel and redeploy, or roll back to the previous deployment there.
 */
type Mode = "easywork" | "website" | "callback";
const FIRST: Mode = process.env.NEXT_PUBLIC_QUOTE_FORM === "website" ? "website" : "easywork";

export function QuotePageForm() {
  const [mode, setMode] = useState<Mode>(FIRST);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("mode") === "callback") setMode("callback");
    // The form in Easywork has no NDIS choice, so the NDIS pages' links keep opening our own form with it chosen.
    else if (q.get("service") === "ndis-cleaning") setMode("website");
  }, []);

  if (mode === "callback") {
    return (
      <Suspense fallback={null}>
        <QuoteForm initialMode="callback" onBackToQuote={() => setMode(FIRST)} />
      </Suspense>
    );
  }
  const callback = (
    <p className="mt-4 text-center text-sm">
      Rather talk it through?{" "}
      <button type="button" onClick={() => { setMode("callback"); track("callback_mode", {}); }} className="font-semibold text-violet underline underline-offset-4">
        Request a quick call back
      </button>
    </p>
  );
  if (mode === "website") return <LeadQuoteForm after={callback} />;
  const link = "font-semibold text-violet-ink underline underline-offset-4";
  return (
    <>
      <EasyworkQuoteForm location="quote_page" />
      {callback}
      <p className="mt-2 text-center text-sm">
        Can&apos;t see the form?{" "}
        <button type="button" onClick={() => setMode("website")} className={link}>Use our simple form</button>
        {site.phone && <>, call <a href={telHref(site.phone)} className={`whitespace-nowrap ${link}`}>{site.phone}</a></>}
        {site.email && <> or email <a href={`mailto:${site.email}`} className={link}>{site.email}</a></>}.
      </p>
    </>
  );
}

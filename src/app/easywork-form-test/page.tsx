import { EasyworkForm } from "@/components/EasyworkForm";
import { pageMeta } from "@/lib/seo";
import { site, telHref } from "@/lib/site";

/*
 * Unlisted test page for Swept's quote form in Easywork (requested by the owner). Nothing links here: keep it
 * out of the menu, footer, sitemap, llms.txt and robots.txt (search engines must be able to read its noindex).
 * It isn't secret – anyone with the address can open it. The website's own quote form (/quote) is unchanged.
 * To remove it, delete this folder and src/components/EasyworkForm.tsx.
 */

/**
 * The form's key: the 22 characters after /embed/ in the code Easywork gives for the form. Set the environment
 * variable EASYWORK_FORM_KEY in Vercel (Production) and redeploy, or replace "FORM-KEY" here. Until there is
 * a real key, the page says the form isn't connected yet.
 */
const EASYWORK_FORM_KEY = process.env.EASYWORK_FORM_KEY?.trim() || "FORM-KEY";
const connected = /^[A-Za-z0-9_-]{22}$/.test(EASYWORK_FORM_KEY);

/** The sticky header at its tallest, on computers: 96px plus its border (77px on phones, src/components/Header.tsx). */
const HEADER_HEIGHT = 97;

export const metadata = {
  ...pageMeta({
    title: "Request Your Free Quote | Swept Cleaning",
    description: "Request a free, no-obligation cleaning quote from Swept Cleaning online, or call or email us.",
    path: "/easywork-form-test",
    noindex: true,
  }),
  robots: { index: false, follow: false },
};

export default function EasyworkFormTestPage() {
  const link = "font-semibold text-violet-ink underline underline-offset-2";
  return (
    <section className="bg-gradient-to-b from-white to-lavender/70">
      {/* This page only: the phone call bar would cover part of the form and lead away from it. */}
      <style>{"[data-mobile-cta-bar]{display:none}"}</style>
      <div className="container-x max-w-3xl pb-20 pt-8 lg:pt-12">
        <h1 className="text-3xl font-extrabold sm:text-[2.6rem]">Request your free quote</h1>
        <p className="mt-3 text-lg">
          Prefer to talk, or can&apos;t see the form?{" "}
          {site.phone && <>Call <a href={telHref(site.phone)} className={`whitespace-nowrap ${link}`}>{site.phone}</a></>}
          {site.phone && site.email && " or "}
          {site.email && <>email <a href={`mailto:${site.email}`} className={link}>{site.email}</a></>}.
        </p>
        <div className="mt-8">
          {connected ? (
            <EasyworkForm src={`https://forms.easywork.au/embed/${EASYWORK_FORM_KEY}`} title="Request your free quote" headerHeight={HEADER_HEIGHT} />
          ) : (
            <p className="rounded-[var(--radius-card)] border border-lilac bg-white p-6">The online form on this page isn&apos;t connected yet. Please call or email us instead.</p>
          )}
        </div>
      </div>
    </section>
  );
}

import { QuotePageForm } from "@/components/QuotePageForm";
import { QuoteSteps } from "@/components/QuoteSteps";
import { Icon } from "@/components/Icon";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free House & Commercial Cleaning Quote | Swept Cleaning",
  description: "Request a free, no-obligation house or commercial cleaning quote from Swept. Tell us what you need in two minutes – Brisbane, Logan, Gold Coast and Tweed Heads.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <section className="bg-gradient-to-b from-white to-lavender/70">
      {/* One column: from 1024px everything stands centred over and under the form. */}
      <div className="container-x pb-20 pt-8 lg:pt-12">
        <div className="mx-auto max-w-4xl">
          <div className="lg:text-center">
            <h1 className="text-3xl font-extrabold sm:text-[2.6rem]">Get a Free Cleaning Quote</h1>
            <p className="mt-3 max-w-2xl text-lg lg:mx-auto">Tell us a little about your cleaning requirements and our team will be in touch to discuss your needs and provide a personalised quote.</p>
          </div>
          <QuoteSteps className="mt-5 sm:mt-6" />
        </div>
        <div className="mx-auto mt-6 max-w-3xl sm:mt-8">
          <QuotePageForm />
          <aside className="mt-8 border-t border-lilac pt-5 text-center text-[0.95rem]">
            <p className="flex items-center justify-center gap-2 font-display font-semibold text-navy"><Icon name="shield" className="size-5 text-violet" />Your details are safe</p>
            <p className="mt-1">We only use your details to respond to this request. We never sell or share them.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

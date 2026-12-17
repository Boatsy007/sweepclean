import type { Guide } from "@/lib/guides";
import { photos } from "@/lib/photos";

/*
 * Sources (checked December 2026):
 * - ABN Lookup (Australian Business Register): free check that an ABN is active and whether it's registered for GST.
 * - business.gov.au (Types of business insurance): public liability covers claims where a business's negligence
 *   causes injury or property damage to others.
 * - AFP National Police Checks: a summary of a person's disclosable police history.
 * - ACCC (Online reviews): businesses must not post fake reviews or remove/edit genuine negative reviews; check
 *   reviews across several sources.
 * - NDIS (How to find and choose a provider): the Provider Finder lists registered providers by suburb or postcode;
 *   NDIA-managed plans must use registered providers.
 * No prices in this guide (links to the Gold Coast price guide instead). Swept facts come from site.ts and areas.ts.
 * Gold Coast suburbs named are those Swept serves (src/lib/suburbs.ts).
 */

export const guide: Guide = {
  slug: "how-to-find-a-reliable-house-cleaner-gold-coast",
  title: "How to Find a Reliable House Cleaner Near You on the Gold Coast",
  metaTitle: "Find a Reliable House Cleaner Gold Coast | Swept Cleaning",
  description:
    "How to find a reliable house cleaner on the Gold Coast – where to look, how to check insurance, police checks and reviews, and what good service looks like.",
  published: "2026-12-17",
  categories: ["Hiring a cleaner", "Regular cleaning"],
  image: photos.quoteCleaner,
  services: ["regular-house-cleaning", "deep-cleaning", "bond-cleaning", "airbnb-cleaning", "ndis-cleaning"],
  areas: ["gold-coast"],
  related: ["questions-to-ask-before-hiring-a-house-cleaner", "how-to-avoid-getting-scammed-by-cleaning-services", "average-price-cleaning-services-gold-coast"],
  sources: [
    { title: "ABN Lookup", url: "https://abr.business.gov.au/", publisher: "Australian Business Register" },
    { title: "Types of business insurance", url: "https://business.gov.au/risk-management/insurance/types-of-business-insurance", publisher: "business.gov.au" },
    { title: "National police checks", url: "https://afp.gov.au/services/national-police-checks", publisher: "Australian Federal Police" },
    { title: "Online reviews for products and services", url: "https://www.accc.gov.au/consumers/advertising-and-promotions/online-reviews-for-product-and-services", publisher: "ACCC" },
    { title: "Consumer rights and guarantees", url: "https://www.accc.gov.au/consumers/buying-products-and-services/consumer-rights-and-guarantees", publisher: "ACCC" },
    { title: "How to find and choose a provider", url: "https://www.ndis.gov.au/participants/working-providers/finding-providers/how-find-and-choose-provider", publisher: "NDIS" },
  ],
  body: [
    {
      type: "p",
      text: "Search \"house cleaner near me\" on the Gold Coast and you'll get pages of results – companies, independent cleaners, booking apps and local listings. Finding one is easy. Finding one who turns up on time, cleans to the same standard every visit and sorts things out when something's missed takes a little more care. This guide covers where to look, what to check and how to tell whether a cleaner will be reliable over the long run, with the local details that matter on the Coast.",
    },
    {
      type: "tip",
      title: "The short version",
      text: "1. **Confirm they actually service your suburb.** 2. **Check their ABN, public liability insurance and police checks.** 3. **Read reviews on more than one site.** 4. **Get a written quote with a room-by-room checklist.** 5. **Choose a business with no lock-in contract** and judge them over the first few visits.",
    },

    { type: "h2", text: "What a reliable cleaner looks like" },
    {
      type: "p",
      text: "Reliability is more than a good first clean. Before you start looking, it helps to know what you're looking for:",
    },
    {
      type: "ul",
      items: [
        "**They turn up when they say they will** – and let you know in advance if anything changes.",
        "**The standard is the same every visit,** because they work from a written checklist rather than memory.",
        "**There's cover when your cleaner is sick or on leave,** so your clean doesn't quietly drop off the calendar.",
        "**You usually see the same cleaner or team,** who learns your home and your priorities.",
        "**They're easy to reach** by phone or email, not just through an app.",
        "**They fix problems.** If something's missed, they come back and put it right without an argument.",
      ],
    },

    { type: "h2", text: "Where to look for a house cleaner near you" },
    { type: "h3", text: "Search online – then check the service area" },
    {
      type: "p",
      text: "A Google search or Google Maps listing is where most people start. Look past the top result: check that the business lists your suburb in its service area, has a real phone number and email, and has a website that explains what's included. The Gold Coast is a long, spread-out city – from Ormeau and Coomera in the north to Coolangatta in the south – and plenty of cleaners only cover part of it. Someone based in [Coomera](/areas/gold-coast/coomera) may not regularly travel to [Palm Beach](/areas/gold-coast/palm-beach), and a cleaner who's always running late from the other end of the Coast is not a reliable one.",
    },
    { type: "h3", text: "Ask neighbours and local groups" },
    {
      type: "p",
      text: "Recommendations from neighbours, friends and local community groups are useful because they come from people with homes like yours. Ask why they'd recommend the cleaner – \"they've turned up every fortnight for two years\" tells you more than \"they're lovely\". A personal recommendation is still worth following up with the checks below.",
    },
    { type: "h3", text: "Companies, independent cleaners and booking platforms" },
    {
      type: "ul",
      items: [
        "**Cleaning companies** usually carry insurance, run police checks, use checklists and can send a replacement cleaner when yours is away. You may see a small team rather than one person.",
        "**Independent cleaners** can offer a very personal service and the same face every time. Ask what happens when they're sick or on holiday, and check their ABN and insurance yourself.",
        "**Booking platforms and marketplaces** make it quick to book, but the cleaner who turns up may change from visit to visit. Check who is responsible if something goes wrong – the platform or the individual cleaner.",
      ],
    },

    { type: "h2", text: "How to check a cleaner before you book" },
    { type: "h3", text: "ABN" },
    {
      type: "p",
      text: "A legitimate cleaning business has an Australian Business Number. You can check it for free on [ABN Lookup](https://abr.business.gov.au/) to confirm it's active and whether the business is registered for GST. It doesn't prove a business is good, but a missing or cancelled ABN is a warning sign.",
    },
    { type: "h3", text: "Public liability insurance" },
    {
      type: "p",
      text: "Public liability insurance covers claims when a business's negligence causes injury or damage to someone else's property – for example, water damage to a timber floor or a broken window. Ask for a certificate of currency, which shows the policy is current. You can read more about what it covers on [business.gov.au](https://business.gov.au/risk-management/insurance/types-of-business-insurance).",
    },
    { type: "h3", text: "Police checks" },
    {
      type: "p",
      text: "A national police check is a summary of a person's disclosable police history. If you'll be out while the cleaner is in your home, or you're giving them a key or lockbox code, ask whether every cleaner who could visit has a current check – not just the business owner.",
    },
    { type: "h3", text: "Reviews" },
    {
      type: "p",
      text: "Read reviews on more than one site, and read the three- and four-star reviews as well as the five-star ones. Look at how the business responds to complaints. The [ACCC](https://www.accc.gov.au/consumers/advertising-and-promotions/online-reviews-for-product-and-services) warns that fake reviews and hiding negative reviews are misleading – a page of identical, vague five-star reviews posted within a few days of each other is worth questioning.",
    },
    { type: "h3", text: "A written quote and checklist" },
    {
      type: "p",
      text: "Before you book, get the price in writing along with a room-by-room list of what's included and what isn't. It makes quotes easy to compare and gives you something to check each clean against. Our list of [questions to ask before hiring a house cleaner](/cleaning-guides/questions-to-ask-before-hiring-a-house-cleaner) covers what to ask in detail.",
    },

    { type: "h2", text: "Gold Coast details to mention when you ask for a quote" },
    {
      type: "p",
      text: "A reliable cleaner will ask about your home before they quote. Mentioning these local details up front avoids surprises on the day:",
    },
    {
      type: "ul",
      items: [
        "**High-rise apartments.** In towers around [Surfers Paradise](/areas/gold-coast/surfers-paradise), [Broadbeach](/areas/gold-coast/broadbeach) and Main Beach, explain visitor parking, lift access and key collection. A cleaner who can't get into the building on time can't clean on time.",
        "**Gated communities.** In estates such as [Hope Island](/areas/gold-coast/hope-island) and Sanctuary Cove, let the cleaner know how gate access works.",
        "**Sand and salt.** Beachside homes collect sand in sliding-door tracks and floors, and salt air leaves a film on glass. Tell the cleaner if these are priorities.",
        "**Humidity and mould.** Warm, humid summers make bathrooms, laundries and wardrobes prone to mould, so mention any problem areas.",
        "**Pets.** Say how many pets you have, whether they shed and whether any need to be kept in a particular room.",
        "**Holiday rentals.** For an Airbnb or holiday let, confirm the cleaner can work within your check-out and check-in times, and who supplies linen.",
        "**Moving out.** End-of-month bond cleans book out quickly on the Gold Coast, so book as soon as you know your vacate date.",
      ],
    },

    { type: "h2", text: "Red flags to watch for" },
    {
      type: "ul",
      items: [
        "No ABN, no insurance, or vague answers when you ask about either.",
        "A price given without asking anything about your home.",
        "Full payment up front for a regular clean, or cash only with no invoice.",
        "A promise that you'll \"definitely\" get your full bond back – bond claims can cover more than cleaning.",
        "Pressure to sign a lock-in contract or book today.",
        "No way to contact anyone other than the cleaner on the day.",
      ],
    },
    {
      type: "p",
      text: "For the warning signs of fake listings and payment scams, see [how to avoid getting scammed by cleaning services](/cleaning-guides/how-to-avoid-getting-scammed-by-cleaning-services).",
    },

    { type: "h2", text: "Judge reliability over the first few visits" },
    {
      type: "p",
      text: "You won't know whether a cleaner is reliable from one visit. A good approach:",
    },
    {
      type: "ol",
      items: [
        "**Start with a thorough first clean.** If your home hasn't been professionally cleaned for a while, the first visit (or a [deep clean](/services/deep-cleaning)) brings it up to standard so regular visits only need to maintain it.",
        "**Walk through the checklist afterwards.** Note anything missed and tell the business straight away.",
        "**Watch how they respond.** A reliable business will fix it quickly and record it for next time.",
        "**Give it three or four visits.** Check that the cleaner arrives when agreed and the standard holds.",
        "**Keep your options open.** Choose a service with no lock-in contract, so you can change frequency or stop if it isn't working.",
      ],
    },

    { type: "h2", text: "NDIS and home care cleaning on the Gold Coast" },
    {
      type: "p",
      text: "If you're using NDIS funding, check how your plan is managed before you choose a cleaner. NDIA-managed plans must use registered providers, which you can search by suburb or postcode with the NDIS [Provider Finder](https://www.ndis.gov.au/participants/working-providers/finding-providers/how-find-and-choose-provider). Self-managed and plan-managed participants can usually choose an unregistered provider – your plan manager or support coordinator can confirm. Consistency matters even more here: ask about a regular cleaner, a set day and time, and how changes are communicated. See [NDIS and home care cleaning](/services/ndis-cleaning).",
    },

    { type: "h2", text: "How much does a cleaner cost on the Gold Coast?" },
    {
      type: "p",
      text: "Prices depend on the size and condition of your home, how often you book and any extras. For typical local rates and per-visit ranges, see our guide to the [average price of cleaning services on the Gold Coast](/cleaning-guides/average-price-cleaning-services-gold-coast). When comparing quotes, compare what's included and how reliable the service is, not just the price – a cheaper cleaner who cancels or misses things often costs more in the end.",
    },

    { type: "h2", text: "Swept Cleaning on the Gold Coast" },
    {
      type: "p",
      text: "Swept provides [regular house cleaning](/services/regular-house-cleaning), deep cleans, [bond cleaning](/services/bond-cleaning), [holiday rental cleaning](/services/airbnb-cleaning) and NDIS and home care cleaning across the [Gold Coast](/areas/gold-coast), from Ormeau and Coomera to [Southport](/areas/gold-coast/southport), [Robina](/areas/gold-coast/robina), [Burleigh Heads](/areas/gold-coast/burleigh-heads) and [Coolangatta](/areas/gold-coast/coolangatta). We're insured, our cleaners are police-checked, every clean follows a written checklist and there's no lock-in contract. If something we've agreed to clean isn't done right, [the Swept Promise](/swept-promise) means we'll come back and fix it at no extra charge. Tell us about your home and we'll send a free, personalised [quote](/quote).",
    },
  ],
  faqs: [
    {
      q: "How do I find a reliable house cleaner near me on the Gold Coast?",
      a: "Start with businesses that list your suburb in their service area, then check their ABN, public liability insurance and police checks, read reviews on more than one site, and get a written quote with a checklist. Choose a service with no lock-in contract and judge reliability over the first few visits.",
    },
    {
      q: "Should I hire a cleaning company or an independent cleaner?",
      a: "Both can work well. Companies usually have insurance, police checks, checklists and a replacement cleaner when yours is away. Independent cleaners can offer a very personal service – ask what happens when they're sick or on holiday, and check their ABN and insurance yourself.",
    },
    {
      q: "What should I check before letting a cleaner into my home?",
      a: "An active ABN, a current public liability insurance certificate, a current police check for every cleaner who could visit, genuine reviews, and a written quote that lists what's included. Also ask how they store keys and access codes.",
    },
    {
      q: "Do Gold Coast cleaners clean high-rise apartments?",
      a: "Many do, but check before you book. Tell the cleaner about visitor parking, lift access and key collection for your building so they can arrive on time.",
    },
    {
      q: "How far ahead should I book a cleaner on the Gold Coast?",
      a: "For regular cleaning, start contacting cleaners a week or two before you'd like to begin, so you have time to compare quotes. For bond cleans, book as soon as you know your vacate date – end-of-month dates are the busiest.",
    },
    {
      q: "What should I do if my cleaner misses something?",
      a: "Tell the business as soon as possible, with photos if you can. A reliable cleaner will come back and fix it. Under the Australian Consumer Law, services must be provided with due care and skill – any business guarantee is in addition to those rights.",
    },
  ],
};

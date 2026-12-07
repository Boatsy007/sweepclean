import type { Guide } from "@/lib/guides";
import { photos } from "@/lib/photos";

/*
 * Sources (checked December 2026):
 * - healthdirect (Dust mite allergy): wash sheets and bedding every week in hot water (over 60°C) to kill
 *   dust mites; or tumble dry on hot for 10 minutes; dust hard surfaces weekly with a damp or electrostatic cloth.
 * - ASCIA allergen minimisation (2024): weekly hot (>60°C) washing of bedding kills mites and removes allergen.
 * - healthdirect (Cat and dog allergy): a vacuum with a HEPA filter helps with pet allergens.
 * - NSW Health (Mould): mould grows in damp, poorly ventilated areas such as bathroom tiles; use exhaust fans
 *   when showering, cooking and doing laundry; open windows when weather permits.
 * - NSW Food Authority (Cleaning and hygiene, food at home): clean sponges, scourers and dish brushes after
 *   each use and let them dry; wash tea towels regularly, and after each use if used on spills.
 * No prices in this guide (owner hasn't asked). Swept facts come from site.ts, services.ts and regularCleaning.ts.
 */

export const guide: Guide = {
  slug: "how-often-should-you-get-your-house-professionally-cleaned",
  title: "How Often Should You Get Your House Professionally Cleaned?",
  metaTitle: "How Often Should You Get a House Cleaner? | Swept Cleaning",
  description:
    "Weekly, fortnightly or monthly? How often to get your house professionally cleaned, based on your household, pets, allergies, climate and budget.",
  published: "2026-12-07",
  categories: ["Regular cleaning", "Tips & how-to"],
  image: photos.regularClean,
  services: ["regular-house-cleaning", "deep-cleaning", "ndis-cleaning", "airbnb-cleaning"],
  related: ["questions-to-ask-before-hiring-a-house-cleaner", "how-much-does-house-cleaning-cost-in-brisbane", "rental-inspection-cleaning-what-should-be-done"],
  sources: [
    { title: "Dust mite allergy", url: "https://www.healthdirect.gov.au/dust-mites", publisher: "healthdirect" },
    { title: "Allergen minimisation", url: "https://www.allergy.org.au/images/pc/ASCIA_PC_Allergen_Minimisation_2024.pdf", publisher: "Australasian Society of Clinical Immunology and Allergy (ASCIA)" },
    { title: "Cat and dog allergy", url: "https://www.healthdirect.gov.au/conditions/allergies/cat-and-dog-allergy", publisher: "healthdirect" },
    { title: "Mould", url: "https://www.health.nsw.gov.au/environment/factsheets/Pages/mould.aspx", publisher: "NSW Health" },
    { title: "Cleaning and hygiene", url: "https://www.foodauthority.nsw.gov.au/consumer/food-at-home/cleaning-and-hygiene", publisher: "NSW Food Authority" },
  ],
  body: [
    {
      type: "p",
      text: "There's no single right answer to how often you should have your house professionally cleaned – but there is a right answer for your household. It depends on how many people live with you, whether you have kids or pets, how much time you have for cleaning between visits, and how clean you like the house to feel. This guide walks through each option so you can choose a frequency you'll actually be happy with.",
    },
    {
      type: "tip",
      title: "The short answer",
      text: "**Weekly** suits busy families, homes with young children or pets, and anyone with allergies. **Fortnightly** suits most couples and smaller families who tidy as they go. **Monthly** suits tidy, smaller households that want regular help with the bigger jobs. And a **one-off deep clean** once or twice a year – or before you start regular cleans – catches the build-up that routine visits don't reach.",
    },

    { type: "h2", text: "How often to get a cleaner: a quick guide by household" },
    {
      type: "ul",
      items: [
        "**Family with young children:** weekly, or fortnightly if you keep up with the daily jobs yourself.",
        "**Pets (especially dogs or cats that shed):** weekly or fortnightly – hair and paw prints build up fast.",
        "**Someone with asthma or dust allergies:** weekly, with bedding washed weekly too (see below).",
        "**Working couple or small family:** fortnightly is usually the best fit.",
        "**Single person or couple in an apartment:** fortnightly or monthly.",
        "**Older person or someone living with a disability:** weekly or fortnightly, at a steady day and time.",
        "**Share house:** weekly or fortnightly for the shared kitchen, bathrooms and living areas.",
        "**Holiday rental or Airbnb:** after every guest checks out, not on a set schedule.",
      ],
    },

    { type: "h2", text: "Weekly house cleaning" },
    {
      type: "p",
      text: "A weekly clean means your home never gets far from clean. Benchtops, bathrooms and floors are done before grime has time to set in, so each visit is a reset rather than a catch-up. It's the best fit when mess builds up quickly – a busy household, toddlers, a dog that comes inside, or long working hours that leave no energy for cleaning at night.",
    },
    {
      type: "p",
      text: "Weekly is also worth considering if someone at home has asthma or a dust mite allergy. Health guidance from [healthdirect](https://www.healthdirect.gov.au/dust-mites) recommends dusting hard surfaces every week with a damp or electrostatic cloth and washing sheets and bedding every week in hot water (over 60°C) to reduce dust mites. A weekly clean takes care of the dusting and floors; you or your cleaner can add a linen change.",
    },

    { type: "h2", text: "Fortnightly house cleaning" },
    {
      type: "p",
      text: "Fortnightly is a popular choice because it balances cost with a home that consistently feels clean. It works well when you're happy to do the small daily jobs – dishes, wiping the kitchen bench after dinner, a quick tidy – and want someone else to handle the bathrooms, floors and dusting properly every two weeks.",
    },
    {
      type: "p",
      text: "The trade-off is that the second week can start to show, particularly in the shower and on hard floors. If you find yourself doing a big clean halfway between visits, that's a sign weekly might suit you better.",
    },

    { type: "h2", text: "Monthly house cleaning" },
    {
      type: "p",
      text: "A monthly clean suits smaller homes and tidy households that do most of the routine cleaning themselves but want regular help with the jobs that slip – the shower screen, skirting boards, ceiling fans and a thorough floor clean. Because there's a month of build-up between visits, each clean usually takes longer than a weekly or fortnightly one.",
    },
    {
      type: "p",
      text: "Monthly cleans work best when you keep on top of the kitchen and bathroom in between. If the house is regularly getting away from you by week three, fortnightly will feel much easier.",
    },

    { type: "h2", text: "When a one-off deep clean makes sense" },
    {
      type: "p",
      text: "A regular clean maintains a home; a deep clean resets it. Deep cleans go further into the build-up – inside the oven, behind and under things, detailed tiles and grout, fans, vents and skirting boards. Consider a [deep clean](/services/deep-cleaning):",
    },
    {
      type: "ul",
      items: [
        "**Before you start regular cleaning,** so every regular visit starts from a clean base. A first visit often takes longer for this reason.",
        "**Once or twice a year,** for example a spring clean, or before the holidays and visitors arrive.",
        "**After an illness, a renovation or a busy stretch** where cleaning fell behind.",
        "**Before selling or after moving into a new home.**",
      ],
    },
    {
      type: "p",
      text: "Moving out of a rental is different again – that's an end-of-lease clean measured against your entry condition report. See [bond cleaning](/services/bond-cleaning) for how that works.",
    },

    { type: "h2", text: "What needs cleaning, and how often" },
    {
      type: "p",
      text: "Even with a professional cleaner, some jobs belong to the household. Here's a practical rhythm for keeping a home clean between visits, based on Australian health and food safety guidance where it applies.",
    },
    { type: "h3", text: "Every day" },
    {
      type: "ul",
      items: [
        "Wash up or run the dishwasher, and wipe kitchen benches after cooking.",
        "Clean sponges, scourers and dish brushes after each use and leave them to dry – the [NSW Food Authority](https://www.foodauthority.nsw.gov.au/consumer/food-at-home/cleaning-and-hygiene) recommends this, and washing tea towels after each use if they've been used to wipe up spills.",
        "Run the bathroom exhaust fan or open a window when you shower, and when cooking or drying clothes.",
        "A quick tidy so surfaces are clear for cleaning.",
      ],
    },
    { type: "h3", text: "Every week" },
    {
      type: "ul",
      items: [
        "Clean toilets, basins and the shower.",
        "Vacuum carpets and rugs, and vacuum and mop hard floors.",
        "Dust hard surfaces with a damp or electrostatic cloth.",
        "Wash sheets and pillowcases (in hot water over 60°C if anyone has a dust mite allergy).",
        "Empty bins and wipe the stovetop, microwave and kitchen sink.",
      ],
    },
    { type: "h3", text: "Every month" },
    {
      type: "ul",
      items: [
        "Detailed shower screen and tile clean.",
        "Skirting boards, light switches, door handles and window sills.",
        "Accessible ceiling fans, air-conditioning vents and blinds.",
        "Wipe kitchen and bathroom cabinet fronts and the rangehood.",
      ],
    },
    { type: "h3", text: "Every three to six months" },
    {
      type: "ul",
      items: [
        "Oven, inside the fridge and inside cupboards.",
        "Windows and sliding-door tracks.",
        "Wash pillows, quilts and mattress protectors.",
        "Move furniture to clean underneath, and a full deep clean of bathrooms and the kitchen.",
      ],
    },
    {
      type: "p",
      text: "A [regular cleaning](/services/regular-house-cleaning) visit covers the weekly list: kitchen benchtops, sink and stovetop, bathrooms, toilets, dusting, vacuuming, mopping and bins. Monthly and seasonal jobs – the oven, blinds, fans, windows and tracks – can be added to any visit, or rotated through your visits so a different area gets extra attention each time.",
    },

    { type: "h2", text: "What changes how often you need a cleaner" },
    { type: "h3", text: "Kids and pets" },
    {
      type: "p",
      text: "Children and pets are the biggest factors. Floors, couches, glass doors and bathrooms get dirty much faster, and pet hair settles into carpets and rugs within days. If you have a dog or cat that sheds, weekly or fortnightly visits keep it under control. If someone at home is allergic to pets, [healthdirect](https://www.healthdirect.gov.au/conditions/allergies/cat-and-dog-allergy) suggests vacuuming with a HEPA-filter vacuum.",
    },
    { type: "h3", text: "Allergies and asthma" },
    {
      type: "p",
      text: "Dust mites and pet allergens build up in bedding, carpets and soft furnishings. Regular, thorough cleaning helps reduce them, which is why weekly cleans suit allergy-prone homes. If you have asthma or allergies, ask your GP for advice specific to you.",
    },
    { type: "h3", text: "South East Queensland's humidity" },
    {
      type: "p",
      text: "In Brisbane, Logan, the Gold Coast and Tweed Heads, warm, humid summers make bathrooms, laundries and wardrobes prone to mould. [NSW Health](https://www.health.nsw.gov.au/environment/factsheets/Pages/mould.aspx) notes that mould grows in damp, poorly ventilated areas such as bathroom tiles, and recommends exhaust fans and opening windows to reduce moisture. Over summer, a shower that's cleaned every week or fortnight is much easier to keep free of mould than one cleaned once a month.",
    },
    { type: "h3", text: "Size of the home and number of people" },
    {
      type: "p",
      text: "More people means more cooking, more showers and more foot traffic. A four-bedroom home with two bathrooms and a family of five will need more frequent cleaning than a two-bedroom apartment for two, even if both households are equally tidy.",
    },
    { type: "h3", text: "Your time, health and routine" },
    {
      type: "p",
      text: "Shift work, long hours, a new baby, recovering from surgery or getting older can all make it harder to keep up. For older people and people living with a disability, a steady weekly or fortnightly routine also means less disruption – see [NDIS and home care cleaning](/services/ndis-cleaning).",
    },
    { type: "h3", text: "Renting" },
    {
      type: "p",
      text: "Regular cleaning makes routine inspections much less stressful, because the home is never far from inspection-ready. Our guide to [rental inspection cleaning](/cleaning-guides/rental-inspection-cleaning-what-should-be-done) covers what property managers look for.",
    },

    { type: "h2", text: "Does more frequent cleaning cost more?" },
    {
      type: "p",
      text: "You'll pay for more visits, but each visit is usually quicker. With weekly or fortnightly cleans there's less build-up, so the cleaner spends less time per visit than on a monthly clean of the same home. Many households find fortnightly the best balance of cost and a consistently clean house.",
    },
    {
      type: "p",
      text: "For typical local prices, see our cost guides for [Brisbane](/cleaning-guides/how-much-does-house-cleaning-cost-in-brisbane), [Logan](/cleaning-guides/how-much-does-house-cleaning-cost-in-logan), the [Gold Coast](/cleaning-guides/average-price-cleaning-services-gold-coast) and [Tweed Heads](/cleaning-guides/average-price-cleaning-services-tweed-heads).",
    },

    { type: "h2", text: "How to choose the right frequency" },
    {
      type: "ol",
      items: [
        "**Notice when the house starts to bother you.** If it's after three or four days, weekly is likely the right fit; if it's after ten days or so, fortnightly.",
        "**Be honest about what you'll do in between.** Daily dishes and wiping up are easy; bathrooms and floors are where most people fall behind.",
        "**Start with a deep clean** if the home hasn't been professionally cleaned for a while, so regular visits only have to maintain it.",
        "**Try a frequency for a month or two,** then adjust. Choose a cleaner with no lock-in contract so you can change it.",
        "**Plan the extras.** Add the oven, blinds or windows to a visit every few months rather than booking separate cleans.",
      ],
    },
    {
      type: "p",
      text: "Before you book, it's worth reading our list of [questions to ask before hiring a house cleaner](/cleaning-guides/questions-to-ask-before-hiring-a-house-cleaner).",
    },

    { type: "h2", text: "Regular cleaning with Swept" },
    {
      type: "p",
      text: "Swept offers weekly, fortnightly and monthly [regular house cleaning](/services/regular-house-cleaning) across [Brisbane](/areas/brisbane), [Logan](/areas/logan), the [Gold Coast](/areas/gold-coast) and [Tweed Heads](/areas/tweed-heads). Every visit follows the same room-by-room checklist, there's no lock-in contract, and you can change your frequency, skip a visit when you're away, or stop at any time. Tell us about your home and how often you'd like us to come, and we'll send a free, personalised [quote](/quote?service=regular-house-cleaning).",
    },
  ],
  faqs: [
    {
      q: "How often should you get your house professionally cleaned?",
      a: "Fortnightly suits most households. Weekly suits families with young children, pets or allergies, and homes where mess builds up quickly. Monthly suits tidy, smaller households that do most of the routine cleaning themselves. A deep clean once or twice a year catches the build-up regular visits don't reach.",
    },
    {
      q: "Is a fortnightly clean enough?",
      a: "For most couples and smaller families, yes – as long as you keep up with dishes, kitchen benches and a quick tidy in between. If you're doing a big clean halfway between visits, weekly will probably suit you better.",
    },
    {
      q: "Is a monthly cleaner worth it?",
      a: "It can be, for a smaller, tidy home where you handle the day-to-day cleaning. A monthly visit takes care of the detailed jobs – showers, skirting boards, fans and a thorough floor clean. Each monthly visit usually takes longer, because there's more build-up.",
    },
    {
      q: "How often should a house with pets be cleaned?",
      a: "Weekly or fortnightly. Pet hair, dander and paw prints build up in floors, rugs and furniture within days, and regular vacuuming helps keep pet allergens down.",
    },
    {
      q: "How often should bathrooms be cleaned?",
      a: "At least weekly for toilets, basins and showers, with a more detailed clean of tiles and the shower screen every month. In humid South East Queensland summers, regular cleaning and good ventilation help stop mould taking hold.",
    },
    {
      q: "How often should I get a deep clean?",
      a: "Once or twice a year for most homes, and before you start regular cleaning so every visit begins from a clean base. A deep clean is also worth booking after a renovation, an illness or a busy stretch.",
    },
    {
      q: "Can I change how often my cleaner comes?",
      a: "With Swept, yes. There's no lock-in contract – you can move between weekly, fortnightly and monthly, skip a visit when you're away, or stop whenever you need to.",
    },
  ],
};

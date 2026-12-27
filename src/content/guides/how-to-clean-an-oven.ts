import type { Guide } from "@/lib/guides";
import { photos } from "@/lib/photos";

/*
 * Sources (read on the source pages, December 2026):
 * - Fisher & Paykel, Built-in convection oven care guide (OB60SA series, NZ/AU/UK/IE/SG, 433827A):
 *   allow the oven to cool to a safe temperature and turn off the power supply before manual cleaning; clean up
 *   easy-to-reach spills to prevent them becoming baked on; oven door: warm water and dishwashing liquid, for
 *   stubborn stains baking soda and warm water with a non-abrasive pad; do not clean or move the oven seal;
 *   racks, side ladders, shelves, pans and trays: mild detergent and hot water; sliding shelves: don't wipe off
 *   the white lubricant, don't put in the dishwasher, don't immerse, no oven cleaner; door glass: no oven
 *   cleaners, harsh/abrasive cleaners, cloths, scouring pads, steel wool or sharp metal scrapers – they scratch
 *   the glass and may damage the coating, which could result in the glass cracking or shattering; the inner pane
 *   can be taken out to clean; the oven door can be removed for access; self clean: remove all shelves, side
 *   ladders and accessories, clean the door first, then remove the ash and wipe with a soft cloth.
 * - Westinghouse Australia, "5 Easy Oven Cleaning Rules with PyroClean": burns off spatters and grease at high
 *   temperatures, producing ash; remove all accessories including shelves, trays and side racks; don't clean
 *   non-stick trays in the cycle; the door stays locked until the cavity has cooled to a safe temperature;
 *   example cycle lengths (one model): light 1 h 30, normal 2 h, intense 2 h 30, excluding cool-down; light
 *   clean every second or third cook if lightly soiled, deeper cycle every 2–3 months; wipe ash with a soft,
 *   damp cloth and warm water; ventilate the room (open a window).
 * - Queensland Fire Department, Appliance fire safety: "Keep the oven, stovetop, and rangehood filters clean and
 *   clear of grease."
 * - healthdirect, Poisoning: cleaning products are a common source of poisoning; Poisons Information Line
 *   13 11 26 at any time; call triple zero (000) in an emergency.
 * Swept facts from src/lib/services.ts: inside the oven is included in a deep clean; every bond clean includes
 * the oven, grill trays, stovetop and rangehood; the oven and stove are an extra on regular cleans.
 * No prices, no product brands recommended, no claims about any product's ingredients.
 */

export const guide: Guide = {
  slug: "how-to-clean-an-oven",
  title: "How to Clean an Oven",
  description:
    "How to clean an oven, step by step: the overnight bicarb soda method, racks and door glass, pyrolytic self-cleaning, and the mistakes that can damage your oven.",
  published: "2026-12-27",
  categories: ["Kitchens", "Tips & how-to"],
  image: photos.cleaner,
  services: ["deep-cleaning", "bond-cleaning", "regular-house-cleaning"],
  related: ["how-to-clean-a-shower-screen", "rental-inspection-cleaning-what-should-be-done", "how-long-does-a-professional-bond-clean-take"],
  sources: [
    { title: "Built-in convection oven care guide (OB60SA series)", url: "https://dam.fisherpaykel.com/KZ3PKN00/at/fqrq7mhnfg2qgn7bv8nh636g/FP-CareGuide-en-OB60SAMPUNB5-OB60SAMPUNG5-OB60SAMPUB5-OB60SAMPUG5-OB60SACPUDX5-OB60SAMPTB5-OB60SAMPTG5-OB60SACPTDX5-OB60SAMTB5-OB60SAMTG5-OB60SACTDX5-Built-inConvectionOven-0-433827A-NZ-AU-UK-IE-SG.pdf", publisher: "Fisher & Paykel" },
    { title: "5 Easy Oven Cleaning Rules with PyroClean", url: "https://www.westinghouse.com.au/unglossy/articles/oven-cleaning-rules-pyroclean/", publisher: "Westinghouse Australia" },
    { title: "Appliance fire safety", url: "https://www.fire.qld.gov.au/safety-education/using-fire-indoors/appliance", publisher: "Queensland Fire Department" },
    { title: "Poisoning", url: "https://www.healthdirect.gov.au/poisoning", publisher: "healthdirect" },
  ],
  body: [
    {
      type: "p",
      text: "Every oven starts life shiny and full of promise. Then comes the Sunday roast, the lasagne that bubbled over, the pizza that shed half its cheese – and one day you open the door and it's less 'kitchen appliance' and more 'archaeological dig'. The good news: you don't need a hazmat suit or an afternoon of swearing. Most baked-on grime gives up to **time, bicarb soda and a little patience**, and the clever bit is knowing what *not* to scrub.",
    },
    {
      type: "p",
      text: "This guide covers how to check what kind of oven you have, the overnight bicarb method step by step, how to clean the racks and the door glass (including the bit between the panes), how to use a pyrolytic self-clean, when oven cleaner makes sense, and how to stop it getting this bad again.",
    },
    {
      type: "tip",
      title: "Quick answer: how do you clean an oven?",
      text: "Make sure the oven is off, cold and switched off at the power. Take out the racks and soak them in hot water with dishwashing liquid. Spread a paste of bicarb soda and water over the inside of the oven (not the heating elements or the door seal) and leave it overnight. Next day, wipe and scrape it off with a damp cloth and a plastic scraper, spritz any chalky residue with white vinegar, wipe again and dry. Clean the door glass with warm soapy water or bicarb paste and a non-abrasive pad – never steel wool or a metal scraper. If you have a pyrolytic (self-cleaning) oven, follow your manual instead.",
    },

    { type: "h2", text: "First: what kind of oven do you have?" },
    {
      type: "p",
      text: "This takes two minutes and saves you from the classic mistake of scrubbing an oven that was designed to clean itself. Look for a 'pyro', 'self clean' or 'clean' setting on the dial or menu, and check the manual (most are online if yours went the way of all manuals).",
    },
    {
      type: "ul",
      items: [
        "**Standard enamel oven.** Smooth, glossy inside, no cleaning setting. This is the one the overnight bicarb method below is made for.",
        "**Pyrolytic (self-cleaning) oven.** Has a pyro or self-clean cycle that burns grime off at very high temperatures and leaves ash to wipe out. Skip ahead to the pyrolytic section, and don't reach for oven cleaner – manufacturers such as Fisher & Paykel advise against harsh, alkaline or abrasive products on their self-cleaning ovens.",
        "**Oven with special liners or coatings.** Some ovens have rough, speckled side panels or other treated surfaces. These have their own care instructions, so check the manual before you put anything on them.",
      ],
    },

    { type: "h2", text: "What you'll need" },
    {
      type: "ul",
      items: [
        "Bicarb soda (sodium bicarbonate) and water",
        "White vinegar in a spray bottle",
        "Dishwashing liquid and hot water",
        "A plastic or silicone scraper (an old spatula works)",
        "Non-scratch scrubbing pads and a few cloths, including a microfibre one",
        "Rubber gloves, an old towel or newspaper for the floor, and a bucket or the laundry tub for the racks",
      ],
    },

    { type: "h2", text: "How to clean an oven with bicarb soda, step by step" },
    {
      type: "p",
      text: "This is the low-fumes, low-drama method for a standard oven. Most of the work is done by the paste while you sleep, which is our favourite kind of cleaning.",
    },
    {
      type: "ol",
      items: [
        "**Turn it off and let it cool completely.** Then switch it off at the power. Fisher & Paykel's care guide, for example, says to let the oven cool to a safe temperature and turn off the power supply before any manual cleaning.",
        "**Empty it out.** Remove the racks, trays and any removable side runners (they come out to make cleaning easier on some ovens – check your manual). Brush or vacuum out loose crumbs and burnt bits.",
        "**Make the paste.** Mix about half a cup of bicarb soda with a few tablespoons of water until it's like a spreadable paste – think thick toothpaste, not soup.",
        "**Spread it on.** With gloves on, coat the base, sides, back and inside of the door, going thicker on the brown, baked-on patches. Keep it off the heating elements, the fan and the rubber door seal. On a gas oven, keep paste and water away from the burner and ignition.",
        "**Leave it overnight.** Shut the door and walk away. The paste will turn brown as it softens the grime – that's a good sign, not a disaster.",
        "**Scrape and wipe.** Next day, use the plastic scraper to lift the paste and grime, then wipe with a damp cloth, rinsing it often. Stubborn spots get a second dab of paste and a non-scratch pad.",
        "**Vinegar for the white bits.** Bicarb loves to leave a chalky film. Spritz it with white vinegar – it fizzes – then wipe it away with a clean, damp cloth.",
        "**Dry, refit and preheat.** Dry the inside with a microfibre cloth, put the clean racks back in, and run the oven empty for a few minutes to drive off any moisture before you cook.",
      ],
    },
    {
      type: "tip",
      title: "Swept tip: leave the door seal alone",
      text: "That rubber or fibre gasket around the door keeps the heat in, and it's easy to damage. Some manufacturers, including Fisher & Paykel, say not to clean or move it at all. Wipe around it, not over it.",
    },

    { type: "h2", text: "How do you clean oven racks?" },
    {
      type: "p",
      text: "Racks are the worst job in the kitchen, mostly because people try to scrub them dry. Soak first, scrub second.",
    },
    {
      type: "ol",
      items: [
        "Lay an old towel in the bottom of the laundry tub or bath (it protects the surface and stops the racks sliding around).",
        "Fill with hot water and a good squirt of dishwashing liquid, then add the racks. Fisher & Paykel's guidance for wire racks, side ladders, pans and trays is simply mild detergent and hot water.",
        "Leave them to soak for a few hours, or overnight for really grubby ones.",
        "Scrub with a non-scratch pad or brush, rinse well and dry before putting them back.",
      ],
    },
    {
      type: "p",
      text: "**Check before you soak:** telescopic or sliding shelves are different. Fisher & Paykel says its sliding shelves should only be wiped with a damp cloth and dishwashing liquid – not put in the dishwasher, not soaked, and not cleaned with oven cleaner – and that the white lubricant you see when they're extended shouldn't be wiped off.",
    },

    { type: "h2", text: "How do you clean the oven door glass?" },
    {
      type: "p",
      text: "The door glass is where enthusiasm does the most damage. It's tempting to attack the brown haze with steel wool or a razor scraper, but oven glass is not the place for it. Fisher & Paykel warns that oven cleaners, harsh or abrasive cleaners, scouring pads, steel wool and sharp metal scrapers scratch the glass and may damage its coating, **which could result in the glass cracking or shattering**. Not the kind of surprise you want with a tray of roast potatoes.",
    },
    {
      type: "ul",
      items: [
        "**For everyday grime:** a soft cloth with warm water and dishwashing liquid.",
        "**For stubborn stains:** a paste of bicarb soda and warm water with a non-abrasive scrubbing pad, then dry with a soft, lint-free cloth – the method Fisher & Paykel recommends for its oven doors.",
        "**Drips between the panes:** on some ovens the inner pane (or the whole door) can be removed for cleaning. Only do it by following your model's instructions – refitting the glass incorrectly can damage the oven, and the oven shouldn't be used unless all the glass is back in place. If you can't find instructions, leave that one to a technician.",
      ],
    },

    { type: "h2", text: "How do you use a pyrolytic self-clean?" },
    {
      type: "p",
      text: "If your oven has a pyrolytic cycle, congratulations: you own a tiny incinerator. Westinghouse explains that the cycle burns spatters, grease and grime off the oven liner at high temperatures, leaving ash you can wipe out. To get it right:",
    },
    {
      type: "ol",
      items: [
        "**Take everything out** – shelves, trays, side racks and any other accessories. Never leave non-stick trays in for the cycle; Westinghouse notes the heat damages non-stick coatings.",
        "**Wipe up big spills and clean the door first,** as Fisher & Paykel's instructions suggest, so nothing bakes onto the glass.",
        "**Pick the cycle.** Lengths vary by model: on one Westinghouse oven, a light clean takes about 1½ hours and an intense clean about 2½ hours, not counting cool-down time. The door stays locked until the oven has cooled to a safe temperature.",
        "**Open a window.** Westinghouse recommends plenty of ventilation while the cycle runs.",
        "**Wipe out the ash** with a soft, damp cloth and warm water once it's cool.",
      ],
    },
    {
      type: "p",
      text: "How often? For its models, Westinghouse suggests a light clean regularly if the oven is lightly soiled every second or third cook, and a deeper cycle every two to three months. Your manual has the final say.",
    },

    { type: "h2", text: "Should you use oven cleaner?" },
    {
      type: "p",
      text: "Heavy-duty oven cleaners can shift years of grime, but they're strong chemicals, and they aren't for every oven or every surface. Check your manual first: Fisher & Paykel, for example, says not to use oven cleaner on its door glass, sliding shelves or control panel, and doesn't recommend harsh or alkaline products for its self-cleaning ovens. If you do use one:",
    },
    {
      type: "ul",
      items: [
        "Read the label and follow it exactly – including the safety directions.",
        "Wear gloves and eye protection, keep the room well ventilated, and keep kids and pets well away.",
        "Never mix it with other cleaning products.",
        "Store it up high in its original container. Cleaning products are one of the common causes of poisoning, according to healthdirect. If someone swallows it or gets it in their eyes, call the Poisons Information Line on **13 11 26** (any time), or triple zero (000) in an emergency.",
      ],
    },

    { type: "h2", text: "How often should you clean your oven?" },
    {
      type: "p",
      text: "There's no magic number – it depends on how much you cook and how messy you are (no judgement). A good rhythm for most homes:",
    },
    {
      type: "ul",
      items: [
        "**After cooking:** once it's cool, wipe up fresh spills. Fisher & Paykel points out that cleaning easy-to-reach spills stops them becoming baked on – today's two-second wipe is next month's half-hour scrape.",
        "**Every few months:** a proper clean with the bicarb method, or a self-clean cycle if you have one.",
        "**Don't let grease build up.** It's not just about looks. Queensland Fire Department's advice is to keep the oven, stovetop and rangehood filters clean and clear of grease.",
      ],
    },
    {
      type: "p",
      text: "Grease in the oven usually means grease on the stovetop and in the rangehood filters too, so they're worth doing on the same day. For a more thorough reset of the whole kitchen, see how a [deep clean](/services/deep-cleaning) works – inside the oven is included.",
    },

    { type: "h2", text: "Moving out? The oven and your bond" },
    {
      type: "p",
      text: "If you're leaving a rental, the oven needs to be left clean along with the rest of the kitchen – and baked-on grease is not a five-minute job on moving day. Start early, or hand it over. Every Swept [bond clean](/services/bond-cleaning) includes the oven, grill trays, stovetop and rangehood. For timing, see [how long a professional bond clean takes](/cleaning-guides/how-long-does-a-professional-bond-clean-take), and for routine inspections, our guide to [rental inspection cleaning](/cleaning-guides/rental-inspection-cleaning-what-should-be-done).",
    },

    { type: "h2", text: "Rather not spend your Saturday inside an oven?" },
    {
      type: "p",
      text: "Fair enough. Swept cleans homes across [Brisbane](/areas/brisbane), [Logan](/areas/logan), the [Gold Coast](/areas/gold-coast) and [Tweed Heads](/areas/tweed-heads). The oven is included in every [deep clean](/services/deep-cleaning) and [bond clean](/services/bond-cleaning), and you can add the oven and stove to a [regular clean](/services/regular-house-cleaning). [Get a free quote](/quote) and we'll put it on your checklist. And once it's sparkling, the bathroom's next: here's [how to clean a shower screen](/cleaning-guides/how-to-clean-a-shower-screen).",
    },
  ],
  faqs: [
    {
      q: "How do I clean a really dirty oven?",
      a: "Give it time rather than muscle. Take out the racks and soak them, coat the inside of the oven with a thick paste of bicarb soda and water (avoiding the elements and door seal), and leave it overnight. Scrape it off with a plastic scraper, repeat on any stubborn patches, then wipe off the residue with white vinegar and a damp cloth. If your oven has a pyrolytic self-clean, use that instead, following the manual.",
    },
    {
      q: "Can I clean my oven with bicarb soda and vinegar?",
      a: "Yes. Use a bicarb soda and water paste to soften baked-on grime – left overnight, it does most of the work – then spray white vinegar on the leftover chalky residue so it's easier to wipe away. It's a good method for standard enamel ovens. Check your manual first if your oven has special liners or a self-cleaning function.",
    },
    {
      q: "How do I clean between the glass on my oven door?",
      a: "On some ovens the inner glass pane, or the whole door, can be removed for cleaning. Follow your model's instructions exactly: refitting the glass incorrectly can damage the oven, and it shouldn't be used unless all the glass is back in place. Clean the glass with warm soapy water or a bicarb paste and a non-abrasive pad – never steel wool or a sharp metal scraper, which can scratch the glass and may lead to it cracking or shattering.",
    },
    {
      q: "Can I use oven cleaner on a self-cleaning (pyrolytic) oven?",
      a: "Check your manual, but generally don't. Self-cleaning ovens are designed to burn off grime during the pyrolytic cycle, and manufacturers such as Fisher & Paykel advise against harsh, alkaline or abrasive cleaning products on them. Remove all the shelves and accessories, run the cycle, then wipe out the ash with a soft, damp cloth.",
    },
    {
      q: "How long does a pyrolytic oven clean take?",
      a: "It depends on the model and the cycle. On one Westinghouse oven, for example, a light clean takes about 1½ hours, a normal clean about 2 hours and an intense clean about 2½ hours, not counting cool-down time. The door stays locked until the oven has cooled to a safe temperature.",
    },
    {
      q: "How often should I clean my oven?",
      a: "Wipe up fresh spills once the oven has cooled, so they don't bake on, and give it a proper clean every few months, depending on how much you cook. Keeping the oven, stovetop and rangehood filters clear of grease is also part of Queensland Fire Department's appliance fire safety advice.",
    },
    {
      q: "Is the oven included in a Swept bond clean?",
      a: "Yes. Every Swept bond clean includes the oven, grill trays, stovetop and rangehood. Inside the oven is also included in a deep clean, and you can add the oven and stove to a regular clean.",
    },
  ],
};

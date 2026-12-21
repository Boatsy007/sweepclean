import type { Guide } from "@/lib/guides";
import { photos } from "@/lib/photos";

/*
 * Sources (checked December 2026):
 * - NHMRC, Australian Drinking Water Guidelines – Hardness (as calcium carbonate): total hardness is calcium +
 *   magnesium expressed as calcium carbonate; above 200 mg/L causes rapid build-up of deposits in hot water pipes
 *   and fittings; major Australian reticulated supplies range from about 5 to about 380 mg/L; surface waters
 *   can generally be expected to have acceptable values.
 * - Logan City Council – Water quality: Logan's supply is in the "good quality" range.
 * - Guardian Glass – ShowerGuard care and cleaning: avoid harshly abrasive cleaners, which will scratch and
 *   damage the surface.
 * - Civic Shower Screens cleaning guide: for EnduroShield-coated glass, avoid rough, gritty, abrasive, highly
 *   acidic or alkaline cleaners, which may damage the protective coating.
 * - Stegbar – Maintaining your new shower: ammonia-free glass cleaner or methylated spirits, wipe and polish with
 *   a lint-free, non-abrasive cloth; following the care steps helps maintain the warranty.
 * - Kermi – Cleaning and maintenance: mild cleaners, e.g. diluted vinegar water 1:1 (manufacturer-specific).
 * - Health Canada: never mix bleach with other cleaning products; bleach + acids (incl. vinegar) releases chlorine gas.
 * - healthdirect – Poisoning: Poisons Information Centre 13 11 26, 24/7; call 000 in an emergency.
 * - NSW Health – Mould: use exhaust fans when bathing and showering; open windows when weather permits.
 * Descaling eraser description is from the product type the owner uses (grey fine-grit pad on a foam block).
 * No prices, no product brands, no claims about any specific product's ingredients.
 */

export const guide: Guide = {
  slug: "how-to-clean-a-shower-screen",
  title: "How to Clean a Shower Screen",
  description:
    "How to clean a shower screen and remove limescale and soap scum: the descaling eraser method, step by step, plus how to avoid scratches and keep glass clear.",
  published: "2026-12-21",
  categories: ["Bathrooms", "Tips & how-to"],
  image: photos.bathroom,
  services: ["regular-house-cleaning", "deep-cleaning", "bond-cleaning"],
  related: ["rental-inspection-cleaning-what-should-be-done", "how-often-should-you-get-your-house-professionally-cleaned", "how-long-does-a-professional-bond-clean-take"],
  sources: [
    { title: "Hardness (as calcium carbonate) – Australian Drinking Water Guidelines", url: "https://guidelines.nhmrc.gov.au/australian-drinking-water-guidelines/part-5/physical-chemical-characteristics/hardness-as-calcium-carbonate", publisher: "National Health and Medical Research Council (NHMRC)" },
    { title: "Water quality", url: "https://logan.qld.gov.au/water-quality", publisher: "Logan City Council" },
    { title: "ShowerGuard care and cleaning", url: "https://www.guardianglass.com/us/en/products/brands/showerguard/care-cleaning", publisher: "Guardian Glass" },
    { title: "Shower screen cleaning guide", url: "https://civicscreens.com.au/assets/info/Civic-Shower-Screen-Cleaning-Guide-7.pdf", publisher: "Civic Shower Screens" },
    { title: "Maintaining your new shower", url: "https://www.stegbar.com.au/information-centre/selection-guides-advice/maintaining-your-new-shower", publisher: "Stegbar" },
    { title: "Correct cleaning and maintenance", url: "https://kermi.com/en/de/shower-design/solutions/guidebook/cleaning-and-maintenance/", publisher: "Kermi" },
    { title: "Reduce your risk of toxic gases: never mix bleach with other cleaning products", url: "https://recalls-rappels.canada.ca/en/alert-recall/reduce-your-risk-toxic-gases-never-mix-bleach-other-cleaning-products", publisher: "Health Canada" },
    { title: "Poisoning", url: "https://www.healthdirect.gov.au/poisoning", publisher: "healthdirect" },
    { title: "Mould", url: "https://www.health.nsw.gov.au/environment/factsheets/Pages/mould.aspx", publisher: "NSW Health" },
  ],
  body: [
    {
      type: "p",
      text: "Nobody buys a clear glass shower screen hoping it'll turn into frosted glass. Yet give it a few months of hot showers, and that sleek, hotel-style panel starts looking like the bathroom window of a 1970s holiday unit. The good news: most of that cloudiness isn't the glass at all. It's a removable crust of minerals and soap, and with the right tool – our favourite is the humble **descaling eraser** – it comes off far more easily than you'd expect.",
    },
    {
      type: "p",
      text: "This guide explains what's actually on your shower screen, how to check your glass before you scrub, the step-by-step descaling eraser method, gentler alternatives, the one chemical combination you must never try, and how to keep the glass clear without a weekly wrestle.",
    },
    {
      type: "tip",
      title: "Quick answer: how do you clean a shower screen?",
      text: "Rinse the glass with warm water, wash off soap scum with dishwashing liquid, then remove limescale on plain (uncoated) glass with a wet descaling eraser and light pressure, testing a hidden corner first. Rinse, squeegee and buff dry with a microfibre cloth. On coated glass, skip abrasives and follow the manufacturer's care instructions. To keep it clear, squeegee after every shower.",
    },
    { type: "h2", text: "What's actually on your shower screen?" },
    {
      type: "p",
      text: "That cloudy film is usually a mix of three things, and knowing which one you're dealing with saves a lot of elbow grease:",
    },
    {
      type: "ul",
      items: [
        "**Limescale (hard water stains).** Tap water carries dissolved calcium and magnesium – that's what 'hardness' measures, expressed as calcium carbonate. Every droplet left on the glass evaporates and leaves its minerals behind. One spot is invisible; a few thousand showers' worth is a white, chalky haze that feels rough to the touch.",
        "**Soap scum.** Soap, shampoo and body oils react with those same minerals and leave a greasy, grey-white film. It's the sticky one – and it glues limescale on even tighter.",
        "**Mould and mildew.** Usually black or pink spots in the seals, corners and bottom tracks, where water sits longest.",
      ],
    },
    {
      type: "p",
      text: "Is our water especially 'hard'? Not usually. Australia's drinking water guidelines note that total hardness in major Australian supplies ranges from about 5 to about 380 mg/L, and that surface waters – like the dams that supply most of South East Queensland – can generally be expected to have acceptable values. Logan City Council, for example, says its supply sits in the 'good quality' range. But 'good quality' water still contains minerals, so even in Brisbane, Logan or on the Gold Coast, a screen that's never dried will eventually build up scale. It's a game of patience, and the water is very patient.",
    },
    { type: "h2", text: "Is your shower glass coated? Check before you scrub" },
    {
      type: "p",
      text: "This is the step most online hacks skip, and it's the one that matters most. Many modern shower screens have a factory-applied protective coating that makes water bead and roll off. Glass and coating manufacturers are very clear about abrasives: Guardian Glass says harshly abrasive cleaners will scratch and damage its coated surface, and Civic Shower Screens warns that rough, gritty, abrasive, highly acidic or alkaline cleaners may damage EnduroShield-style coatings. Stegbar recommends wiping with a non-abrasive cloth and notes that following its care steps helps maintain the warranty.",
    },
    {
      type: "ul",
      items: [
        "**Look for a small logo or brand mark** etched or printed in a lower corner of the glass – coated glass is often marked.",
        "**Check your paperwork.** Builder handover packs, renovation invoices and warranty cards often name the glass and any coating.",
        "**Watch the water.** Freshly cleaned coated glass tends to bead water into round droplets; uncoated glass lets it spread out in sheets.",
        "**Renting?** Ask your property manager before using anything abrasive – it's their glass and their warranty.",
      ],
    },
    {
      type: "tip",
      title: "Swept tip",
      text: "If your glass is coated, or you're not sure, skip the descaling eraser and follow the manufacturer's care instructions instead. A cloudy screen is annoying; a scratched coating is permanent.",
    },
    { type: "h2", text: "What is a descaling eraser?" },
    {
      type: "p",
      text: "A descaling eraser is a small, hand-sized block – typically a firm, grey, fine-grit pad bonded to a foam backing. If you've ever used a fine sanding sponge, you'll recognise the feel. There's no chemical in it; it works mechanically, gently grinding away the mineral crust that sprays struggle to soften once it's been building for months.",
    },
    {
      type: "p",
      text: "That's exactly why it's so satisfying on old, stubborn limescale on plain glass – and exactly why it needs respect. It *is* an abrasive, the very category glass manufacturers warn about. Used wet, with light pressure, on uncoated toughened glass, it's brilliant. Used dry, with gusto, on the wrong surface, it's a very efficient way to make things worse. Think of it like a good kitchen knife: amazing in the right hands, not a toy.",
    },
    {
      type: "p",
      text: "**Don't confuse it with a melamine 'magic' sponge.** Those white foam sponges are also mildly abrasive and also work on light scale, but a fine-grit descaling eraser is firmer and cuts through heavier build-up faster – which is the whole point, and also why the technique below matters.",
    },
    { type: "h2", text: "How to clean a shower screen with a descaling eraser, step by step" },
    {
      type: "p",
      text: "Set aside 15–30 minutes for a heavily scaled screen. You'll need a descaling eraser, dishwashing liquid, a soft sponge or cloth, a bucket or the shower itself for rinsing, a squeegee and a microfibre cloth.",
    },
    {
      type: "ol",
      items: [
        "**Ventilate.** Turn on the exhaust fan or open a window – good habit for any bathroom job.",
        "**Rinse the glass with warm water** to soften the soap scum.",
        "**Wash off the soap scum first.** Wipe the glass with a soft sponge and a few drops of dishwashing liquid in warm water, then rinse. This removes the greasy layer so the eraser can get to the scale instead of skating around on soap.",
        "**Do a test patch.** Pick a low corner that's hard to see. Wet the eraser and the glass, rub lightly for a few seconds, rinse, dry, and check under good light from an angle. No haze or fine scratches? You're good to go.",
        "**Keep everything wet.** Never use the eraser dry. Re-wet the pad and the glass often – water carries away the loosened mineral and stops grit dragging across the surface.",
        "**Use light pressure and let the pad do the work.** Work in small sections with overlapping straight strokes or small circles. You'll feel the surface change from rough to glassy-smooth as the scale lifts.",
        "**Rinse and check as you go.** Dry a section with the microfibre cloth and look across the glass toward a light. Stop as soon as it's clear and smooth – there's no prize for extra scrubbing.",
        "**Mind the edges.** Keep the eraser on the glass only. Avoid metal frames, chrome or black-finish hardware, plastic seals, mirrors and acrylic panels.",
        "**Final rinse, squeegee and buff.** Rinse the whole screen, squeegee from top to bottom, then buff with a dry microfibre cloth for a streak-free finish.",
        "**Rinse the eraser** and let it air-dry so grit and mineral don't build up in the pad.",
      ],
    },
    {
      type: "tip",
      title: "The fingertip test",
      text: "Not sure if you're done? Dry a section and run a clean fingertip across it. Limescale feels slightly rough or 'grabby'; clean glass feels slick. Your fingertip is more honest than your eyes when the glass is wet.",
    },
    { type: "h2", text: "Other ways to clean a shower screen without scratching" },
    {
      type: "p",
      text: "For light marks, newer screens or coated glass, start gentle and only step up if you need to:",
    },
    {
      type: "ul",
      items: [
        "**Dishwashing liquid and warm water** – handles fresh soap scum and is gentle on almost everything.",
        "**Ammonia-free glass cleaner or methylated spirits** – Stegbar recommends these, wiped and polished with a lint-free, non-abrasive cloth.",
        "**Diluted white vinegar** – vinegar is a mild acid that softens mineral deposits. Some manufacturers suggest it (Kermi, for example, suggests diluted vinegar water at 1:1), while others warn against acidic cleaners on their coatings, so check your own glass's care instructions first and keep it off natural stone, grout and metal finishes. Spray, leave for a few minutes, wipe with a soft cloth and rinse well.",
        "**Never use steel wool, scouring powders or metal scrapers** on shower glass – they're far coarser than a descaling eraser and scratch easily.",
      ],
    },
    { type: "h2", text: "Can you mix bleach and vinegar to clean a shower screen?" },
    {
      type: "p",
      text: "No. Never mix bleach with vinegar or any acidic cleaner (including many limescale removers, toilet and drain cleaners, or lemon juice). Health Canada warns that bleach combined with acids releases chlorine gas, and that bleach mixed with ammonia releases toxic chloramine gas. Use one product at a time, rinse thoroughly in between, and keep the room ventilated.",
    },
    {
      type: "p",
      text: "If anyone feels unwell after exposure to a cleaning product, call the Poisons Information Centre on **13 11 26** (24 hours, Australia-wide). If someone has collapsed or is struggling to breathe, call **000**.",
    },
    { type: "h2", text: "How to clean shower screen tracks, frames and seals" },
    {
      type: "p",
      text: "A sparkling panel in a grubby frame is like polished shoes with odd socks. Clean the tracks and frame with warm soapy water and an old soft toothbrush, rinse and dry. Check the rubber seals and the silicone along the base – mould spots that come back no matter how often you clean usually mean the mould has grown into the silicone or seal itself, and replacing it is often the real fix.",
    },
    { type: "h2", text: "How to stop limescale coming back on your shower screen" },
    {
      type: "p",
      text: "Limescale is a slow build, so the easiest clean is the one you never have to do:",
    },
    {
      type: "ul",
      items: [
        "**Squeegee after every shower.** Ten seconds, top to bottom. No water left to evaporate means no minerals left behind – this one habit does more than any product.",
        "**Run the exhaust fan.** NSW Health recommends exhaust fans when bathing and showering, and opening windows when the weather allows. A drier bathroom means less mould in the seals and corners.",
        "**Give it a quick weekly wipe** with warm soapy water so soap scum never gets the chance to glue scale to the glass.",
        "**Leave the door open after showering** so the cubicle can dry out.",
        "**Keep the descaling eraser for the occasional reset**, not as an everyday scrubber.",
      ],
    },
    { type: "h2", text: "Why is my shower screen still cloudy after cleaning?" },
    {
      type: "p",
      text: "If you've removed every trace of build-up – the glass feels smooth – but it still looks milky or hazy, the surface of the glass itself may be etched or scratched. That's damage, not dirt, and no amount of cleaning will reverse it. Stop scrubbing (you'll only make it worse) and talk to a glass specialist about your options.",
    },
    { type: "h2", text: "Professional shower screen cleaning in Brisbane, Logan, the Gold Coast and Tweed Heads" },
    {
      type: "p",
      text: "Shower screens are one of those jobs that's quick to maintain and slow to rescue. If yours has gone past 'quick wipe' territory, a [deep clean](/services/deep-cleaning) tackles the built-up scale, soap scum, tracks and seals in one go, and [regular house cleaning](/services/regular-house-cleaning) keeps bathrooms on top of it week to week. Moving out? Shower screens are a classic inspection checkpoint – see what's usually expected in our guide to [rental inspection cleaning](/cleaning-guides/rental-inspection-cleaning-what-should-be-done), or book a full [bond clean](/services/bond-cleaning).",
    },
    {
      type: "p",
      text: "We clean across [Brisbane](/areas/brisbane), [Logan](/areas/logan), the [Gold Coast](/areas/gold-coast) and [Tweed Heads](/areas/tweed-heads). Tell us about your bathroom and [get a free quote](/quote?service=deep-cleaning).",
    },
  ],
  faqs: [
    {
      q: "How do I get my shower screen really clean?",
      a: "Work in two stages: first remove the soap scum with warm water and dishwashing liquid, then remove the limescale (hard water stains). On plain glass, a wet descaling eraser with light pressure lifts even old, stubborn scale; on coated glass, follow the manufacturer's care instructions. Rinse, squeegee and buff with a dry microfibre cloth for a streak-free finish.",
    },
    {
      q: "Do descaling erasers scratch shower glass?",
      a: "They can if they're misused. A descaling eraser is an abrasive pad, so always use it wet, with light pressure, on plain (uncoated) glass, and test a small hidden corner first. Never use it dry, and keep it off coated glass, mirrors, acrylic, chrome and other metal finishes.",
    },
    {
      q: "Can I use a descaling eraser on coated shower glass?",
      a: "We don't recommend it. Glass and coating manufacturers advise against abrasive cleaners on coated shower glass because they can damage the protective coating, and using them may affect your warranty. Follow the coating manufacturer's care instructions instead.",
    },
    {
      q: "Is vinegar safe for cleaning shower screens?",
      a: "Diluted white vinegar softens limescale on many plain glass screens, and some manufacturers suggest it. Others advise against acidic cleaners on their coatings, so check your glass's care instructions first. Keep vinegar off natural stone and metal finishes, rinse well, and never mix it with bleach.",
    },
    {
      q: "What's the best thing to clean a shower screen with?",
      a: "It depends on the build-up and the glass. For fresh soap scum, warm water and dishwashing liquid is enough. For stubborn limescale on plain (uncoated) glass, a wet descaling eraser used with light pressure works well. For coated glass, use only what the coating manufacturer recommends. Finish with a squeegee and a microfibre cloth.",
    },
    {
      q: "Can I use a descaling eraser on taps, tiles or mirrors?",
      a: "Keep it to plain shower glass. A descaling eraser is abrasive, so it can dull or scratch chrome and black tapware, mirror backings and coatings, acrylic panels and some tile glazes. Use a soft cloth and a gentle bathroom cleaner on those surfaces instead.",
    },
    {
      q: "How often should I clean my shower screen?",
      a: "Squeegee it after every shower and give it a quick wipe with warm soapy water once a week. With that routine, a deeper descale should only be needed occasionally rather than every week.",
    },
    {
      q: "What's the fastest way to stop limescale coming back?",
      a: "Don't let water dry on the glass. A ten-second squeegee after each shower, plus running the exhaust fan, removes most of the water before its minerals can be left behind.",
    },
  ],
};

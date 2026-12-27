#!/usr/bin/env node
/*
 * A form in Easywork, on a page that shows it – with a made-up form in its place (nothing is sent anywhere).
 *
 *   BASE=http://localhost:3100 PAGE=/quote node scripts/easywork-form-check.cjs
 *
 * Also run it with PAGE=/ , PAGE=/contact and
 * a suburb page (PAGE=/areas/gold-coast/helensvale).
 *
 * 1. The page itself: the phone number and email address stand beside the form as ordinary links.
 * 2. generate_lead: none before sending, exactly one when the form says an enquiry was received (also when it says so
 *    twice), none for the same words from anybody else, and only lead_type and form_location in it.
 * 3. Phone, tablet and computer: the frame takes the form's height, no horizontal scrolling, layout shift under 0.1
 *    (the shift when the thank-you replaces the form is printed as well, not judged).
 *    The form is loaded once, and the outline shown until then is gone.
 * 4. On the homepage and suburb pages: the NDIS line under the form leads to our own form with NDIS chosen, and that
 *    form sends to /api/quote as it did (the request is answered here, nothing is sent).
 * 5. On /quote: the call-back form and our own form are one press away, gone after sending, and NDIS links open ours.
 */
const { chromium } = require("playwright");
const BASE = (process.env.BASE || "http://localhost:3100").replace(/\/$/, "");
const PAGE = process.env.PAGE || "/quote";
// The one event each page's form must send: the same values as the website's own form it stands in for.
const LEAD = PAGE === "/contact" ? { lead_type: "callback" }
  : PAGE === "/" ? { lead_type: "quote_hero", form_location: "homepage_hero" }
  : PAGE.startsWith("/areas/") ? { lead_type: "quote_hero", form_location: "suburb_hero" }
  : { lead_type: "quote", form_location: "quote_page" };
const failures = [];
const ok = (what, pass, detail = "") => { console.log(`${pass ? "ok  " : "FAIL"} ${what}${detail ? ` (${detail})` : ""}`); if (!pass) failures.push(what); };

// Stands in for the form: as tall as the real one at that width, a thank-you after the button.
const FORM = `<!doctype html><meta charset="utf-8"><title>Made-up form</title><body style="margin:0"><main id="m"><input id="box" aria-label="Name" autocomplete="off"><button id="send" style="margin-top:300px">Send</button></main><script>
// Asked for while the page is still being read, a frame can have no size yet: it starts once it has one.
(function start() { if (!innerHeight) return setTimeout(start, 10);
const to = document.referrer ? new URL(document.referrer).origin : "*", m = document.getElementById("m");
// On /quote as tall as the real form; in a card, as tall as the room the page keeps for it.
const room = innerHeight, tall = () => (CARD ? room : innerWidth < 500 ? 1330 : 1000);
let h = tall(); const size = (show) => { m.style.height = h + "px"; parent.postMessage(show === undefined ? { type: "easywork:form-size", height: h } : { type: "easywork:form-size", height: h, show }, to); };
size();
document.getElementById("send").onclick = () => { parent.postMessage({ type: "easywork:form-sent" }, to); parent.postMessage({ type: "easywork:form-sent" }, to); h = 420; size(0); };
})();
</script>`;

(async () => {
  const html = await (await fetch(BASE + PAGE)).text();
  ok("phone and email stand on the page as ordinary links", /href="tel:/.test(html.slice(html.indexOf("<main"))) && /href="mailto:/.test(html.slice(html.indexOf("<main"))));
  const browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
  await Promise.all([[390, 844], [820, 1180], [1280, 800]].map(async ([width, height]) => {
    const page = await (await browser.newContext({ viewport: { width, height }, isMobile: width < 900, hasTouch: width < 900 })).newPage();
    const outside = []; let asked = 0;
    await page.route("**/*", (r) => {
      const u = r.request().url();
      if (u.startsWith("https://forms.easywork.au/embed/")) asked++;
      if (u.startsWith("https://forms.easywork.au/embed/")) return r.fulfill({ contentType: "text/html", body: FORM.replace("CARD", String(PAGE !== "/quote")) });
      if (u.startsWith(BASE) || u.startsWith("data:") || u.startsWith("blob:")) return r.continue();
      outside.push(u); return r.abort();
    });
    await page.addInitScript(() => {
      window.events = []; window.gtag = (...a) => window.events.push(a); window.cls = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(BASE + PAGE, { waitUntil: "load" });
    const el = page.locator('iframe[src^="https://forms.easywork.au/embed/"]');
    await el.scrollIntoViewIfNeeded();
    const form = page.frameLocator('iframe[src^="https://forms.easywork.au/embed/"]');
    await page.locator("[data-outline]").waitFor({ state: "detached", timeout: 5000 }).catch(() => {});
    ok(`${width}px: the outline behind the form is gone once the form is there`, (await page.locator("[data-outline]").count()) === 0);
    ok(`${width}px: the form is asked for once`, asked === 1, String(asked));
    await form.locator("#send").waitFor();
    await page.waitForTimeout(700);
    const at = `${width}px`, want = await form.locator("#m").evaluate((m) => m.getBoundingClientRect().height);
    const tall = (await el.boundingBox()).height;
    ok(`${at}: one form, as tall as it says`, (await el.count()) === 1 && Math.abs(tall - want) < 2, `${tall} of ${want}`);
    ok(`${at}: no horizontal scrolling`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    const cls = await page.evaluate(() => window.cls);
    ok(`${at}: layout shift under 0.1`, cls < 0.1, cls.toFixed(3));
    const leads = () => page.evaluate(() => window.events.filter((e) => e[1] === "generate_lead"));
    await page.evaluate(() => window.postMessage({ type: "easywork:form-sent" }, "*"));
    await form.locator("#box").fill("Made-up Name");
    await page.waitForTimeout(200);
    ok(`${at}: nothing counted before sending, nor for a message from anybody else`, (await leads()).length === 0);
    await form.locator("#send").click();
    await page.waitForTimeout(400);
    const got = await leads();
    ok(`${at}: counted once, with no personal details`, got.length === 1 && JSON.stringify(got[0][2]) === JSON.stringify(LEAD), JSON.stringify(got));
    ok(`${at}: the frame shrinks to the thank-you, which is on screen`, await el.boundingBox().then((b) => b.height === 420 && b.y > -300 && b.y < height));
    console.log(`     ${at}: layout shift with the thank-you ${(await page.evaluate(() => window.cls)).toFixed(3)}`);
    if (PAGE === "/contact") ok(`${at}: no way to a second form offered after sending`, (await page.getByText("Back to the online quote").count()) === 0);
    if (PAGE === "/quote") {
      const own = page.locator("#qf-firstName"), frame = page.locator("main iframe");
      const callback = () => page.locator("h2:has-text('Request a call back')").waitFor({ timeout: 5000 }).then(() => true, () => false);
      ok(`${at}: no second form offered after sending`, (await page.getByText("Request a quick call back").count()) + (await page.getByText("Use our simple form").count()) === 0);
      await page.goto(BASE + PAGE, { waitUntil: "networkidle" });
      // Scrolled there first and left to settle: a click straight after a scroll can land in the frame's old place.
      await page.getByText("Request a quick call back").scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.getByText("Request a quick call back").click();
      ok(`${at}: the call-back form opens`, await callback() && (await page.locator('main iframe[title="Request your free quote"]').count()) === 0);
      await page.getByText("Back to the online quote").click();
      await page.getByText("Use our simple form").click();
      ok(`${at}: our own form opens, with the keyboard in its first field`, (await own.count()) === 1 && (await frame.count()) === 0 && await own.evaluate((e) => e === document.activeElement));
      await page.goto(BASE + PAGE + "?service=ndis-cleaning", { waitUntil: "networkidle" });
      await page.locator("#qf-cleaningType").waitFor();
      const ndis = () => page.waitForFunction(() => document.querySelector("#qf-cleaningType")?.value === "ndis_home_care", null, { timeout: 5000 }).then(() => true, () => false);
      const before = await ndis();
      await page.getByText("Request a quick call back").click();
      await page.getByText("Back to the online quote").click();
      ok(`${at}: NDIS links open our own form with it chosen, also after the call-back form`, before && await ndis());
      await page.goto(BASE + PAGE + "?mode=callback", { waitUntil: "networkidle" });
      ok(`${at}: ?mode=callback opens the call-back form`, await callback());
    }
    if (LEAD.lead_type === "quote_hero") {
      await page.goto(BASE + PAGE, { waitUntil: "load" });
      const line = page.locator('#quote a[href="/quote?service=ndis-cleaning"]');
      ok(`${at}: the NDIS line is under the form`, (await line.count()) === 1 && await line.isVisible());
      let posted;
      await page.route("**/api/quote", (r) => { posted = r.request().postDataJSON(); return r.fulfill({ contentType: "application/json", body: '{"ok":true}' }); });
      await line.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await line.click();
      await page.waitForURL((u) => u.pathname === "/quote" && u.searchParams.get("service") === "ndis-cleaning");
      await page.waitForFunction(() => document.querySelector("#qf-cleaningType")?.value === "ndis_home_care");
      ok(`${at}: it leads to our own form with NDIS chosen, with no Easywork form`, (await page.locator("main iframe").count()) === 0);
      for (const [id, v] of [["firstName", "Test"], ["lastName", "Person"], ["suburb", "Robina 4226"], ["phone", "0412 345 678"], ["email", "test@example.com"]]) await page.fill(`#qf-${id}`, v);
      await page.check("#qf-consent");
      await page.locator('form:has(#qf-firstName) button[type="submit"]').click();
      await page.waitForURL((u) => u.pathname === "/quote/thanks").catch(() => {});
      ok(`${at}: that form sends to /api/quote with NDIS`, posted?.kind === "quote" && posted.cleaningType === "ndis_home_care" && posted.formLocation === "quote_page" && posted.consent === true, JSON.stringify(posted)?.slice(0, 200));
    }
    ok(`${at}: nothing else outside was asked for`, outside.length === 0, [...new Set(outside)].slice(0, 3).join(" "));
    await page.context().close();
  }));
  // A visitor quicker than the page's own scripts: what the form says before they run is still counted, once.
  if (PAGE !== "/contact") {
    const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
    await page.route("**/*", async (r) => {
      const u = r.request().url();
      if (u.startsWith("https://forms.easywork.au/embed/")) return r.fulfill({ contentType: "text/html", body: FORM.replace("CARD", "true").replace("})();\n</script>", 'document.getElementById("send").click(); })();\n</script>') });
      if (!u.startsWith(BASE)) return r.abort();
      if (u.includes("/_next/static/chunks/")) await new Promise((done) => setTimeout(done, 1500));
      return r.continue();
    });
    await page.addInitScript(() => { window.events = []; window.gtag = (...a) => window.events.push(a); window.said = 0; addEventListener("message", (e) => { if (e.data?.type === "easywork:form-sent" && !window.said) window.said = performance.now(); }); });
    await page.goto(BASE + PAGE, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    const [said, started, got] = await page.evaluate(() => [window.said, performance.getEntriesByType("resource").filter((e) => e.name.includes("/chunks/")).reduce((m, e) => Math.max(m, e.responseEnd), 0), window.events.filter((e) => e[1] === "generate_lead").length]);
    ok("an enquiry sent before the page's scripts have started is counted once", said > 0 && said < started && got === 1, `said at ${Math.round(said)}, scripts at ${Math.round(started)}, counted ${got}`);
  }
  await browser.close();
  console.log(failures.length ? `\n${failures.length} problem(s)` : "\nAll right");
  process.exit(failures.length ? 1 : 0);
})();

#!/usr/bin/env node
/*
 * Google reviews integration check – SIMULATED Google (no account, credentials or billing).
 *
 *   npm run build && node scripts/reviews-check.cjs
 *
 * Starts the built site with different reviews settings. scripts/lib/google-mock-preload.cjs redirects the
 * site's calls to Google's OAuth / Business Profile / Places hosts to a local mock. Checks that:
 *  - with nothing configured the homepage shows the empty state (no rating, stars or count) and makes no Google call;
 *  - an API key alone never switches on the billable Places API;
 *  - Business Profile reviews are fetched server-side, cached, and shown with name, text, stars and date,
 *    newest first, with the overall rating and count; anonymous reviewers, translations, unsafe photo hosts
 *    and HTML in review text are handled; no credential reaches the browser;
 *  - zero reviews → empty state; Google errors or timeouts → empty state, page unaffected, quick answer;
 *  - the last good reviews are served if Google fails later;
 *  - Places API results are never cached and carry author attribution links;
 *  - no review / rating structured data is added to any page.
 * It does NOT prove a real Google connection: that needs the owner's credentials (docs/GOOGLE-REVIEWS.md).
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const PRELOAD = path.join(__dirname, "lib", "google-mock-preload.cjs");
const MOCK_PORT = 3699;
const failures = [], notes = [];
const expect = (label, cond, detail = "") => (cond ? notes.push(`✓ ${label}`) : failures.push(`✗ ${label}${detail ? ": " + detail : ""}`));

// ---- Mock Google
let mode = "reviews"; // reviews | zero | fail | hang
let hits = [];
const SECRET = "test-secret-DO-NOT-LEAK-1234";
const REFRESH = "test-refresh-DO-NOT-LEAK-5678";
const gbpReviews = [
  { reviewId: "r1", reviewer: { displayName: "Alice Example", profilePhotoUrl: "https://lh3.googleusercontent.com/a/photo1" }, starRating: "FIVE", comment: "Brilliant clean, the shower has never looked better.", createTime: "2027-03-02T01:00:00Z" },
  { reviewId: "r2", reviewer: { isAnonymous: true, displayName: "Should Not Show" }, starRating: "FOUR", comment: "Good job overall.", createTime: "2027-02-10T01:00:00Z" },
  { reviewId: "r3", reviewer: { displayName: "Bruno Example", profilePhotoUrl: "https://evil.example.com/x.png" }, starRating: "THREE", comment: "(Translated by Google) Good service\n\n(Original)\nBuen servicio <img src=x onerror=alert(1)>", createTime: "2027-03-20T01:00:00Z" },
  { reviewId: "r4", reviewer: { displayName: "Cara Example" }, starRating: "FIVE", createTime: "2027-01-05T01:00:00Z" },
];
const send = (res, code, obj) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(obj)); };
const mockSrv = http.createServer((req, res) => {
  let body = ""; req.on("data", (c) => (body += c)); req.on("end", () => {
    hits.push({ url: req.url, method: req.method, body, auth: req.headers.authorization || "", key: req.headers["x-goog-api-key"] || "", mask: req.headers["x-goog-fieldmask"] || "" });
    if (mode === "hang") return; // never answers
    if (req.url.startsWith("/oauth2.googleapis.com/token")) return mode === "fail" ? send(res, 500, { error: "x" }) : send(res, 200, { access_token: "ya29.mock", expires_in: 3599 });
    if (mode === "fail") return send(res, 500, { error: { message: "simulated" } });
    if (req.url.startsWith("/mybusiness.googleapis.com/") || req.url.startsWith("/businessprofilereviews.googleapis.com/")) {
      if (req.url.startsWith("/businessprofilereviews.googleapis.com/")) {
        // v1alpha shapes: integer starRating, reviewer.profilePhotoUri, totalSize; average from reviewSummary.
        if (/\/reviewSummary(\?|$)/.test(req.url)) return send(res, 200, mode === "zero" ? { name: "locations/222/reviewSummary" } : { name: "locations/222/reviewSummary", averageRating: 4.7, reviewCount: 23 });
        const v1 = gbpReviews.map(({ reviewer, starRating, ...r }) => ({ ...r, name: `locations/222/reviews/${r.reviewId}`, starRating: { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 }[starRating], reviewer: reviewer.isAnonymous ? {} : { displayName: reviewer.displayName, profilePhotoUri: reviewer.profilePhotoUrl } }));
        return mode === "zero" ? send(res, 200, {}) : send(res, 200, { reviews: v1, totalSize: 23 });
      }
      return mode === "zero" ? send(res, 200, {}) : send(res, 200, { reviews: gbpReviews, averageRating: 4.25, totalReviewCount: 4 });
    }
    if (req.url.startsWith("/places.googleapis.com/")) {
      return send(res, 200, { rating: 4.8, userRatingCount: 9, reviews: [
        { name: "places/P/reviews/1", rating: 5, text: { text: "Places review text" }, originalText: { text: "Places review text" }, publishTime: "2027-04-01T00:00:00Z", authorAttribution: { displayName: "Dana Example", uri: "https://www.google.com/maps/contrib/123", photoUri: "https://lh3.googleusercontent.com/a/d" } },
      ] });
    }
    send(res, 404, {});
  });
});

let port = 3710;
async function withServer(env, fn) {
  const p = port++;
  const server = spawn(process.execPath, [require.resolve("next/dist/bin/next", { paths: [root] }), "start", "-p", String(p)], {
    cwd: root,
    env: { PATH: process.env.PATH, HOME: process.env.HOME, NODE_ENV: "production", PORT: String(p), NODE_OPTIONS: `--require ${PRELOAD}`, GOOGLE_MOCK_URL: `http://127.0.0.1:${MOCK_PORT}`, ...env },
    stdio: "ignore",
  });
  try {
    const t = Date.now();
    for (;;) { try { if ((await fetch(`http://localhost:${p}/robots.txt`)).ok) break; } catch {} if (Date.now() - t > 30000) throw new Error("server did not start"); await new Promise((r) => setTimeout(r, 300)); }
    hits = [];
    await fn(`http://localhost:${p}`);
  } finally { server.kill(); }
}
const api = async (base) => { const t = Date.now(); const r = await fetch(`${base}/api/reviews`); return { status: r.status, cc: r.headers.get("cache-control") || "", xr: r.headers.get("x-robots-tag") || "", json: await r.json(), ms: Date.now() - t, text: "" }; };
const GBP = { GBP_CLIENT_ID: "test-client.apps.googleusercontent.com", GBP_CLIENT_SECRET: SECRET, GBP_REFRESH_TOKEN: REFRESH, GBP_ACCOUNT_ID: "accounts/111", GBP_LOCATION_ID: "locations/222" };

async function browse(base, fn) {
  const b = await chromium.launch();
  try {
    const page = await b.newPage({ viewport: { width: 1366, height: 900 } });
    const errors = []; page.on("pageerror", (e) => errors.push(e.message));
    const apiCalls = []; page.on("request", (r) => { if (r.url().includes("/api/reviews")) apiCalls.push(r.url()); });
    await page.route(/googletagmanager|google-analytics/, (r) => r.abort());
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await fn(page, errors, apiCalls);
  } finally { await b.close(); }
}
const ld = (html) => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join(" ");

(async () => {
  await new Promise((r) => mockSrv.listen(MOCK_PORT, "127.0.0.1", r));

  // 1. Nothing configured (today's production set-up).
  await withServer({}, async (base) => {
    const r = await api(base);
    expect("Not configured: /api/reviews → 200 unconfigured, no reviews", r.status === 200 && r.json.status === "unconfigured" && r.json.reviews.length === 0, JSON.stringify(r.json));
    expect("Not configured: CDN-cacheable and noindex", /s-maxage=3600/.test(r.cc) && r.xr === "noindex", `${r.cc} / ${r.xr}`);
    const html = await (await fetch(base + "/")).text();
    expect("Homepage HTML has the reviews section as a compact invitation (static, no API needed)", /id="reviews-h"[^>]*>Reviews on Google</.test(html) && /Had a clean with Swept\? We(&#x27;|')d love to hear how it went/.test(html) && !/Customer reviews</.test(html));
    expect("Homepage HTML shows no rating, count or stars", !/out of 5|Google reviews<|\d(\.\d)? stars/i.test(html.replace(/<script[\s\S]*?<\/script>/g, "")));
    expect("No review/rating structured data on the homepage", !/"(Review|AggregateRating)"|reviewRating|aggregateRating/.test(ld(html)));
    expect("Hero badge in static HTML: unrated, links to the configured Google review link, no rating", /data-google-badge="unrated"/.test(html) && html.includes('href="https://g.page/r/CR7NNzK52ulNEAI/review"') && /Leave us a Google review/.test(html));
    expect("Write a Google review button uses the configured link (works without the API)", /<a href="https:\/\/g\.page\/r\/CR7NNzK52ulNEAI\/review"[^>]*>Write a Google review/.test(html));
    await browse(base, async (page, errors, calls) => {
      await page.waitForTimeout(3000);
      expect("Browser: badge stays unrated (no number or stars) when Google isn't connected", (await page.locator('[data-google-badge="unrated"]').count()) === 1 && (await page.locator("[data-google-badge] linearGradient").count()) === 0);
      await page.locator("#reviews").scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
      expect("Browser: compact invitation shown, no page errors", (await page.locator('[data-reviews-state="empty"]').count()) === 1 && (await page.locator("#reviews .card").count()) === 1 && errors.length === 0, errors.join("; "));
      const box = await page.locator("#reviews .card").boundingBox();
      expect("Browser: invitation is compact (under 260px tall on desktop)", box && box.height < 260, box && String(Math.round(box.height)));
      expect("Browser: one /api/reviews request", calls.length === 1, String(calls.length));
    });
    expect("Not configured: no call to Google", hits.length === 0, JSON.stringify(hits));
  });

  // 2. A Places API key alone must not switch on the billable API.
  await withServer({ GOOGLE_PLACES_API_KEY: "AIza-test", GOOGLE_PLACE_ID: "ChIJtest" }, async (base) => {
    const r = await api(base);
    expect("Places key without GOOGLE_REVIEWS_PROVIDER=places → unconfigured, no Google call", r.json.status === "unconfigured" && hits.length === 0);
  });

  // 3. Google Business Profile with reviews.
  mode = "reviews";
  await withServer({ ...GBP }, async (base) => {
    const r = await api(base);
    const tok = hits.find((h) => h.url.startsWith("/oauth2.googleapis.com/token"));
    const rev = hits.find((h) => h.url.startsWith("/mybusiness.googleapis.com/v4/accounts/111/locations/222/reviews"));
    expect("GBP: token refreshed server-side with the refresh token", !!tok && tok.method === "POST" && tok.body.includes("grant_type=refresh_token") && tok.body.includes(encodeURIComponent(REFRESH)));
    expect("GBP: reviews requested with the access token (v4 path)", !!rev && rev.auth === "Bearer ya29.mock", JSON.stringify(hits.map((h) => h.url)));
    const j = r.json;
    expect("GBP: status ok, rating 4.3 (4.25 rounded), count 4", j.status === "ok" && j.rating === 4.3 && j.count === 4, JSON.stringify({ s: j.status, r: j.rating, c: j.count }));
    expect("GBP: newest first", j.reviews.map((x) => x.id).join(",") === "r3,r1,r2,r4", j.reviews.map((x) => x.id).join(","));
    const by = Object.fromEntries(j.reviews.map((x) => [x.id, x]));
    expect("GBP: anonymous reviewer shown as 'A Google user'", by.r2.author === "A Google user" && !by.r2.photoUrl);
    expect("GBP: review text passed through exactly as Google provides it (not edited)", by.r3.text === gbpReviews[2].comment, by.r3.text);
    expect("GBP: photo from a non-Google host dropped, Google photo kept", !by.r3.photoUrl && by.r1.photoUrl === "https://lh3.googleusercontent.com/a/photo1");
    expect("GBP: star-only review kept with empty text", by.r4.rating === 5 && by.r4.text === "");
    const raw = JSON.stringify(j);
    expect("GBP: response carries no credentials", !raw.includes(SECRET) && !raw.includes(REFRESH) && !raw.includes("ya29") && !raw.includes("test-client"));
    expect("GBP: CDN cache 1 hour + stale-while-revalidate", /s-maxage=3600/.test(r.cc) && /stale-while-revalidate=86400/.test(r.cc), r.cc);
    const before = hits.length; await api(base);
    expect("GBP: second request served from the server cache (no new Google call)", hits.length === before);
    await browse(base, async (page, errors, calls) => {
      await page.locator("#reviews").scrollIntoViewIfNeeded();
      await page.waitForSelector('[data-reviews-state="reviews"]', { timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(500);
      expect("Browser: a single /api/reviews request for the page (shared loader)", calls.length === 1, String(calls.length));
      const cards = page.locator("#reviews li.card");
      expect("Browser: 4 review cards shown", (await cards.count()) === 4, String(await cards.count()));
      const txt = await page.locator("#reviews").innerText();
      expect("Browser: names, text, dates shown", txt.includes("Alice Example") && txt.includes("Brilliant clean") && txt.includes("A Google user") && txt.includes("March 2027"));
      expect("Browser: overall rating and count shown", (await page.locator('#reviews [aria-label="Rated 4.3 out of 5 from 4 Google reviews"]').count()) === 1);
      expect("Browser: per-review star labels", (await page.locator('#reviews [aria-label="Rated 5 out of 5"]').count()) === 2);
      expect("Browser: HTML in review text shown as text (not run)", txt.includes("<img src=x onerror=alert(1)>") && (await page.locator('#reviews img[src="x"]').count()) === 0);
      expect("Browser: attribution 'Reviews and ratings from Google'", txt.includes("Reviews and ratings from Google"));
      expect("Browser: expanded to the full section (one h2, eyebrow, no invitation)", (await page.locator("#reviews h2").count()) === 1 && /customer reviews/i.test(txt) && !txt.includes("Had a clean with Swept"));
      expect("Browser: no page errors", errors.length === 0, errors.join("; "));
    });
    const html = await (await fetch(base + "/")).text();
    expect("GBP: homepage HTML still the static invitation (reviews load in the browser) and no review schema", /Had a clean with Swept/.test(html) && !/"(Review|AggregateRating)"/.test(ld(html)));
  });

  // 4. v1alpha endpoint.
  await withServer({ ...GBP, GBP_ACCOUNT_ID: "", GBP_REVIEWS_API: "v1alpha" }, async (base) => {
    const r = await api(base);
    expect("GBP v1alpha: uses businessprofilereviews host, no account ID needed", r.json.status === "ok" && hits.some((h) => h.url.startsWith("/businessprofilereviews.googleapis.com/v1alpha/locations/222/reviews?")));
    expect("GBP v1alpha: average rating from getReviewSummary (with the access token)", hits.some((h) => h.url === "/businessprofilereviews.googleapis.com/v1alpha/locations/222/reviewSummary" && h.auth === "Bearer ya29.mock") && r.json.rating === 4.7 && r.json.count === 23, JSON.stringify({ r: r.json.rating, c: r.json.count }));
    const by = Object.fromEntries(r.json.reviews.map((x) => [x.id, x]));
    expect("GBP v1alpha: integer star ratings and profilePhotoUri read", by.r1 && by.r1.rating === 5 && by.r1.photoUrl === "https://lh3.googleusercontent.com/a/photo1" && by.r3.rating === 3 && !by.r3.photoUrl, JSON.stringify(by.r1));
  });

  // 5. Zero reviews → empty state.
  mode = "zero";
  await withServer({ ...GBP }, async (base) => {
    const r = await api(base);
    expect("Zero reviews: status ok, count 0, no rating", r.json.status === "ok" && r.json.count === 0 && r.json.rating === null, JSON.stringify(r.json));
    await browse(base, async (page) => {
      await page.locator("#reviews").scrollIntoViewIfNeeded(); await page.waitForTimeout(1000);
      expect("Zero reviews: browser shows the empty state", (await page.locator('[data-reviews-state="empty"]').count()) === 1);
    });
  });

  // 6. Google failing → error status, short cache, page fine.
  mode = "fail";
  await withServer({ ...GBP }, async (base) => {
    const r = await api(base);
    expect("Google 500: 200 with status error and a 5-minute cache", r.status === 200 && r.json.status === "error" && /s-maxage=300/.test(r.cc), `${r.status} ${JSON.stringify(r.json)} ${r.cc}`);
    const n = hits.length; await api(base);
    expect("Google 500: retry is held back for 5 minutes (no hammering)", hits.length === n);
    const home = await fetch(base + "/");
    expect("Google 500: homepage still 200", home.status === 200);
    await browse(base, async (page, errors) => {
      await page.locator("#reviews").scrollIntoViewIfNeeded(); await page.waitForTimeout(1000);
      expect("Google 500: browser shows the empty state, no errors", (await page.locator('[data-reviews-state="empty"]').count()) === 1 && errors.length === 0);
    });
  });

  // 7. Google hanging → answered within the timeout.
  mode = "hang";
  await withServer({ ...GBP }, async (base) => {
    const r = await api(base);
    expect("Google not answering: /api/reviews answers in under 7 s with status error", r.json.status === "error" && r.ms < 7000, `${r.ms} ms`);
    const t = Date.now(); const home = await fetch(base + "/"); await home.text();
    expect("Google not answering: homepage unaffected (static, fast)", home.status === 200 && Date.now() - t < 2000, `${Date.now() - t} ms`);
  });

  // 8. Stale-if-error: last good reviews served when Google fails later.
  mode = "reviews";
  await withServer({ ...GBP, GOOGLE_REVIEWS_CACHE_SECONDS: "1" }, async (base) => {
    const a = await api(base);
    mode = "fail"; await new Promise((r) => setTimeout(r, 1500));
    const b = await api(base);
    expect("Google fails after a good fetch: last good reviews still served", a.json.status === "ok" && b.json.status === "ok" && b.json.reviews.length === 4 && /s-maxage=300/.test(b.cc), `${b.json.status} ${b.cc}`);
  });

  // 9. Places API (explicitly enabled) – never cached, attribution links.
  mode = "reviews";
  await withServer({ GOOGLE_REVIEWS_PROVIDER: "places", GOOGLE_PLACES_API_KEY: "AIza-test-key", GOOGLE_PLACE_ID: "ChIJtest" }, async (base) => {
    const r = await api(base);
    const h = hits.find((x) => x.url.startsWith("/places.googleapis.com/v1/places/ChIJtest"));
    expect("Places: key sent server-side with a minimal field mask", !!h && h.key === "AIza-test-key" && h.mask === "rating,userRatingCount,reviews");
    expect("Places: not stored (Cache-Control private, no-store)", r.cc === "private, no-store", r.cc);
    expect("Places: no API key in the response", !JSON.stringify(r.json).includes("AIza"));
    const n = hits.length; await api(base);
    expect("Places: each request goes to Google (no caching of Places content)", hits.length > n);
    await browse(base, async (page) => {
      await page.locator("#reviews").scrollIntoViewIfNeeded();
      await page.waitForSelector('[data-reviews-state="reviews"]', { timeout: 8000 }).catch(() => {});
      const a = page.locator('#reviews a[href="https://www.google.com/maps/contrib/123"]');
      expect("Places: author name links to the reviewer's Google profile (nofollow)", (await a.count()) === 1 && /nofollow/.test((await a.getAttribute("rel")) || ""));
      expect("Places: 'Google Maps' text attribution shown", (await page.locator("#reviews").innerText()).includes("Reviews and ratings from Google Maps"));
    });
  });

  // 10. No credentials or Google API hosts in browser bundles.
  const dir = path.join(root, ".next", "static");
  const files = []; const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : files.push(p); } };
  walk(dir);
  const leaks = files.filter((f) => /\.(js|css)$/.test(f) && /GBP_|GOOGLE_PLACES_API_KEY|client_secret|refresh_token|mybusiness\.googleapis|places\.googleapis|businessprofilereviews/.test(fs.readFileSync(f, "utf8")));
  expect("Browser bundles contain no credentials or Google API hosts", leaks.length === 0, leaks.join(", "));

  mockSrv.close();
  console.log(notes.join("\n"));
  if (failures.length) { console.error("\n" + failures.join("\n")); console.error(`\n${failures.length} reviews check(s) failed`); process.exit(1); }
  console.log("\nAll reviews checks passed (simulated Google)");
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });

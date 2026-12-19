/*
 * TEST ONLY – loaded with NODE_OPTIONS="--require …" by scripts/reviews-check.cjs, never by the site.
 * Sends the site's calls to Google's OAuth, Business Profile and Places hosts to a local mock
 * (GOOGLE_MOCK_URL), so the reviews integration can be tested with no Google account, credentials or
 * billing. Does nothing unless GOOGLE_MOCK_URL is set.
 */
const mock = process.env.GOOGLE_MOCK_URL;
const HOSTS = ["oauth2.googleapis.com", "mybusiness.googleapis.com", "businessprofilereviews.googleapis.com", "places.googleapis.com"];
if (mock) {
  const realFetch = globalThis.fetch;
  globalThis.fetch = (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    try {
      const u = new URL(url);
      if (u.protocol === "https:" && HOSTS.includes(u.host)) return realFetch(`${mock}/${u.host}${u.pathname}${u.search}`, init);
    } catch {}
    return realFetch(input, init);
  };
}

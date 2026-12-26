// Guide pages: routing, head tags, sources, links, honesty wording.
// Run: node --test tests/guides.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { GUIDE_PAGES, renderGuideHtml } from "../guides.js";
import worker from "../index.js";

const env = { ASSETS: { fetch: async () => new Response("nf", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };
const get = (path, headers) => worker.fetch(new Request(`https://esbeincorporated.org${path}`, { headers }), env, ctx);
const PATHS = GUIDE_PAGES.map((p) => p.path);
const sitemap = fs.readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const EXISTING = ["/", "/donate", "/community", "/va-claim-guide", "/nexus-letter", "/privacy", "/terms", "/about", "/programs", "/contact"];

test("thirteen guide pages with unique titles and descriptions", () => {
  assert.equal(PATHS.length, 13);
  for (const key of ["path", "title", "description", "h1"])
    assert.equal(new Set(GUIDE_PAGES.map((p) => p[key])).size, 13, key);
});

test("every guide is served, in the sitemap, and has a markdown copy", async () => {
  for (const path of PATHS) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    assert.match(res.headers.get("content-type"), /text\/html/);
    assert.match(res.headers.get("content-security-policy"), /default-src 'self'/);
    assert.ok(sitemap.includes(`<loc>https://esbeincorporated.org${path}</loc>`), path);
    const md = await get(`${path}.md`);
    assert.equal(md.status, 200, `${path}.md`);
  }
});

test("shared head, analytics, privacy and honesty wording", () => {
  for (const page of GUIDE_PAGES) {
    const html = renderGuideHtml(page, 2026);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, page.path);
    assert.ok(html.includes(`<link rel="canonical" href="https://esbeincorporated.org${page.path}" />`));
    assert.match(html, /gtag\('set', 'allow_ad_personalization_signals', false\);\s*gtag\('config'/);
    assert.match(html, /src="\/ads\.js"/);
    assert.match(html, /aivaclaims\.com\/sign-up\?[^"]*guide_cta|aivaclaims\.com\/sign-up\?[^"]*calculator_cta/);
    assert.match(html, /not a government website/);
    assert.match(html, /not affiliated with or endorsed by the U\.S\. Department of Veterans Affairs/);
    assert.doesNotMatch(html, /\bguaranteed?\b|we (will )?file (it )?for you|maximi[sz]e your|you (will|should) (get|receive|qualify)/i, page.path);
    assert.doesNotMatch(html, /undefined|NaN|\[object Object\]/, page.path);
    for (const m of html.matchAll(/<script type="application\/(ld\+)?json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(m[2]);
  }
});

test("every section with rules or rates cites va.gov or eCFR", () => {
  for (const page of GUIDE_PAGES.filter((p) => p.path !== "/va-guides"))
    for (const s of page.sections) {
      const urls = (s.links || []).map((l) => l.url);
      assert.ok(urls.some((u) => /^https:\/\/www\.(va\.gov|benefits\.va\.gov|ecfr\.gov)\//.test(u)), `${page.path}#${s.id} has no primary source`);
    }
});

test("internal links resolve to real pages", async () => {
  const known = new Set([...EXISTING, ...PATHS]);
  for (const path of [...EXISTING, ...PATHS]) {
    const html = await (await get(path)).text();
    for (const [, target] of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
      if (/\.(css|js|svg|png|ico|md|json|xml|txt)$/.test(target) || target.startsWith("/.well-known")) continue;
      assert.ok(known.has(target), `${path} links to unknown ${target}`);
    }
  }
});

test("existing pages link to the guides", async () => {
  for (const path of EXISTING.filter((p) => !["/privacy", "/terms"].includes(p)))
    assert.ok((await (await get(path)).text()).includes('href="/va-guides"'), path);
});

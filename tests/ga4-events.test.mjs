// GA4 conversion-event coverage: the events Google Ads imports
// (aiva_signup_click 7855556310, donate_click 7855556313 in account
// 681-385-8588) must actually be fired by the shipped site, and every
// public page must carry the GA4 tag so the events can reach GA4.
// Run: node --test tests/ga4-events.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const bundle = fs.readFileSync(path.join(root, "index.js"), "utf8");
const ads = fs.readFileSync(path.join(root, "public/ads.js"), "utf8");

test("every page template carries the GA4 tag (all ten pages)", () => {
  assert.equal((bundle.match(/G-YLVSKGE4LT/g) || []).length, 20);
  assert.equal((bundle.match(/googletagmanager\.com\/gtag\/js/g) || []).length, 10);
});

test("ads.js fires both Ads conversion events with exact GA4 names", () => {
  assert.match(ads, /gaEvent = 'aiva_signup_click'/);
  assert.match(ads, /gaEvent = 'donate_click'/);
  assert.match(ads, /gtag\('event', gaEvent, params\)/);
  assert.match(ads, /aivaclaims\.com' && url\.pathname\.startsWith\('\/sign-up'\)/);
  assert.match(ads, /url\.pathname === '\/donate'/);
});

test("the CTAs the events describe exist in the bundle", () => {
  assert.ok(bundle.includes("aivaclaims.com/sign-up"), "AIVA sign-up CTA missing");
  assert.ok(bundle.includes("www.every.org/esbe-incorporated"), "Every.org donate CTA missing");
});

test("ads.js is loaded on all ten page templates", () => {
  assert.equal((bundle.match(/src="\/ads\.js"/g) || []).length, 10);
});

test("CSP allows the hosts gtag.js actually collects to", () => {
  // gtag.js sends GA4 hits by fetch/beacon to analytics.google.com,
  // www.google.com and stats.g.doubleclick.net (observed live in a
  // browser console 2026-10-27: every collect was CSP-blocked when
  // connect-src listed only www.google-analytics.com). The img-src
  // fallback needs the same hosts.
  const csp = bundle.match(/connect-src ([^;]+);/)?.[1] ?? "";
  for (const h of ["https://www.google-analytics.com", "https://region1.google-analytics.com", "https://analytics.google.com", "https://www.google.com", "https://stats.g.doubleclick.net"])
    assert.ok(csp.includes(h), `connect-src missing ${h}`);
});

test("CSP allows the Google Ads conversion hosts and no remarketing script", () => {
  // Host list: Google tag CSP guide, "Google Ads" section (2026-12-08),
  // limited to what a headless Chromium run observed or the guide requires
  // for conversion measurement. Ad personalization is off, so the
  // remarketing script host stays out of script-src.
  const csp = bundle.match(/"(default-src 'self';[^"]+)"/)?.[1] ?? "";
  const dir = (name) =>
    csp.split(";").map((d) => d.trim().split(/\s+/)).find((d) => d[0] === name) ?? [];
  const need = {
    "script-src": ["www.googletagmanager.com", "www.googleadservices.com", "www.google.com"],
    "img-src": ["www.googleadservices.com", "www.google.com", "googleads.g.doubleclick.net", "pagead2.googlesyndication.com"],
    "connect-src": ["www.googletagmanager.com", "www.googleadservices.com", "www.google.com", "googleads.g.doubleclick.net", "pagead2.googlesyndication.com", "ad.doubleclick.net"],
    "frame-src": ["www.googletagmanager.com"],
  };
  for (const [name, hosts] of Object.entries(need))
    for (const h of hosts) assert.ok(dir(name).includes(`https://${h}`), `${name} missing ${h}`);
  assert.ok(!dir("script-src").includes("https://googleads.g.doubleclick.net"));
});

test("every page turns ad personalization signals off before any config", () => {
  const re = /gtag\('js', new Date\(\)\);\s*gtag\('set', 'allow_ad_personalization_signals', false\);\s*gtag\('config'/g;
  assert.equal((bundle.match(re) || []).length, 10);
});

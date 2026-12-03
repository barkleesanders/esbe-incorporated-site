// Organization (NGO) JSON-LD identity fields. `sameAs` lists identity pages
// of ESBE Incorporated only (registries keyed to the EIN) — never a document
// — and every NGO block carries the one canonical @id sister sites reference.
// Run: node --test tests/org-schema.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const bundle = fs.readFileSync(path.join(root, "index.js"), "utf8");

const ORG_ID = "https://esbeincorporated.org/#organization";
const SAME_AS = [
  "https://projects.propublica.org/nonprofits/organizations/871218291",
  "https://app.candid.org/profile/16614286/esbe-incorporated/",
  "https://www.every.org/esbe-incorporated",
];

// The blocks are static JSON inside the page templates (no interpolation
// after the fix), so they parse as-is.
const blocks = [...bundle.matchAll(/<script type="application\/ld\+json">(.*?)<\\\/script>/g)].map(
  (m) => JSON.parse(m[1]),
);
const orgs = blocks.filter((b) => b["@type"] === "NGO");

test("every page's NGO block carries the canonical @id, legal name and EIN", () => {
  assert.equal(orgs.length, 10);
  for (const org of orgs) {
    assert.equal(org["@id"], ORG_ID);
    assert.equal(org.name, "ESBE Incorporated");
    assert.equal(org.legalName, "ESBE Incorporated");
    assert.equal(org.taxID, "87-1218291");
  }
});

test("sameAs is the verified registry set, with no documents", () => {
  const withSameAs = orgs.filter((org) => "sameAs" in org);
  assert.equal(withSameAs.length, 8);
  for (const org of withSameAs) {
    assert.deepEqual(org.sameAs, SAME_AS);
    for (const url of org.sameAs) assert.doesNotMatch(url, /\.pdf($|\?)/i);
  }
  assert.ok(!bundle.includes('"sameAs":["${determinationLetter}"]'));
});

test("the home WebSite block's publisher references the same entity", () => {
  const site = blocks.find((b) => b["@type"] === "WebSite");
  assert.equal(site.publisher["@id"], ORG_ID);
});

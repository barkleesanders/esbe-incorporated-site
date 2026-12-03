#!/usr/bin/env python3
"""Fix the Organization (NGO) JSON-LD identity fields in index.js.

Why: the NGO block's `sameAs` held one entry, the IRS determination-letter
PDF. `sameAs` is for identity/profile pages of the entity; a document is
not one. This is entity-disambiguation hygiene only — it makes no ranking
or rich-result claim.

What this patch does, to every NGO block the bundle renders (10 pages):
  * adds the canonical `@id` https://esbeincorporated.org/#organization
    (the one identifier sister sites use when they reference ESBE
    Incorporated) and `legalName`;
  * on the 8 blocks that carried `sameAs`, replaces the PDF with the three
    registry pages keyed to EIN 87-1218291. Each was checked 2026-12-03:
      - projects.propublica.org/nonprofits/organizations/871218291
        (HTTP 200, "Esbe Incorporated")
      - app.candid.org/profile/16614286/esbe-incorporated/
        (HTTP 200, "Esbe Incorporated | EIN 87-1218291")
      - www.every.org/esbe-incorporated (the page answers automated
        fetches with a bot checkpoint; every.org's own API returns this
        slug with ein 871218291)
  * points the home WebSite block's `publisher` at the same `@id`.
`taxID` ("87-1218291") was already present and is unchanged. The
determination letter stays where it belongs: the visible "Read the IRS
determination letter" links.

Rule for future edits: add a URL to `sameAs` only after fetching it and
confirming it is a profile/registry page of ESBE Incorporated. No ESBE
LinkedIn company page exists as of 2026-12-03; do not add a guessed slug.

Run from the repo root:  python3 patch_sameas.py
Assertion-guarded: every replacement checks its expected count, and the
script refuses to run twice. After patching, run `node --test tests/`.
"""
import pathlib
import sys

ORG_ID = "https://esbeincorporated.org/#organization"
SAME_AS = (
    '"sameAs":["https://projects.propublica.org/nonprofits/organizations/871218291",'
    '"https://app.candid.org/profile/16614286/esbe-incorporated/",'
    '"https://www.every.org/esbe-incorporated"]'
)

path = pathlib.Path(__file__).with_name("index.js")
src = path.read_text(encoding="utf-8")

if ORG_ID in src:
    sys.exit("patch_sameas.py: already applied (canonical @id present); refusing to run twice")


def replace(text, old, new, count):
    found = text.count(old)
    assert found == count, f"expected {count} of {old[:70]!r}, found {found}"
    return text.replace(old, new)


# 1. Every NGO block opens with the same prefix: 10 blocks.
src = replace(
    src,
    '{"@context":"https://schema.org","@type":"NGO","name":"ESBE Incorporated",',
    '{"@context":"https://schema.org","@type":"NGO","@id":"%s","name":"ESBE Incorporated","legalName":"ESBE Incorporated",' % ORG_ID,
    10,
)

# 2. The 8 blocks that listed the determination-letter PDF as sameAs.
src = replace(src, '"sameAs":["${determinationLetter}"]', SAME_AS, 8)

# 3. Home WebSite block: publisher references the same entity.
src = replace(
    src,
    '"publisher":{"@type":"NGO","name":"ESBE Incorporated","url":"https://esbeincorporated.org/"}',
    '"publisher":{"@type":"NGO","@id":"%s","name":"ESBE Incorporated","url":"https://esbeincorporated.org/"}' % ORG_ID,
    1,
)

assert '"sameAs":["${determinationLetter}"]' not in src
assert src.count('"@id":"%s"' % ORG_ID) == 11
path.write_text(src, encoding="utf-8")
print("patch_sameas.py: applied (10 NGO blocks, 8 sameAs sets, 1 publisher reference)")

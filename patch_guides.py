#!/usr/bin/env python3
"""Wire guides.js (calculator, condition, TDIU, PACT Act and DBQ pages) into the site.

Assertion-guarded and refuses to run twice. After patching run
`node mcp/build-content.mjs` and `node --test tests/*.test.mjs`.
"""
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).parent


def edit(path, old, new, count=1):
    p = ROOT / path
    s = p.read_text()
    found = s.count(old)
    assert found == count, f"{path}: anchor count {found} != {count} for {old[:90]!r}"
    p.write_text(s.replace(old, new))


if "./guides.js" in (ROOT / "index.js").read_text():
    sys.exit("patch_guides: already applied — refusing to run twice")

IMPORT = 'import { GUIDE_PAGES, renderGuideHtml } from "./guides.js";\n'
# Markdown copy of the new section fields (same code in both registries).
MD_OLD = """    for (const p of s.paragraphs || []) out.push(p, "");
"""
MD_NEW = """    for (const p of s.paragraphs || []) out.push(p, "");
    for (const t of [s.table, ...(s.moreTables || [])].filter(Boolean)) {
      out.push(`**${t.caption}**`, "", `| ${t.head.map(esc).join(" | ")} |`, `| ${t.head.map(() => "---").join(" | ")} |`);
      for (const r of t.rows) out.push(`| ${r.map(esc).join(" | ")} |`);
      out.push("");
    }
"""
AFTER_OLD = """    if (s.facts?.length) {
      out.push("| | |", "| --- | --- |");"""
AFTER_NEW = """    for (const p of s.after || []) out.push(p, "");
    if (s.facts?.length) {
      out.push("| | |", "| --- | --- |");"""

# ---- ai-readable.js (standalone registry, also feeds the MCP content) ----
edit("ai-readable.js", "const DETERMINATION_LETTER =\n",
     'import { GUIDE_PAGES } from "./guides.js";\n\nconst DETERMINATION_LETTER =\n')
# ---- index.js (deployed bundle) ----
s = (ROOT / "index.js").read_text()
(ROOT / "index.js").write_text(IMPORT + s)

for path, export in (("ai-readable.js", "export const"), ("index.js", "var")):
    edit(path, f"{export} registry = new Map(PAGES.map((p) => [p.path, p]));",
         f"PAGES.push(...GUIDE_PAGES);\n{export} registry = new Map(PAGES.map((p) => [p.path, p]));")
    edit(path, MD_OLD, MD_NEW)
    edit(path, AFTER_OLD, AFTER_NEW)
    edit(path, "and their .md versions, /llms.txt",
         "and their .md versions, /va-guides and the guide pages it lists, /llms.txt")

edit("index.js", 'app.get("*", (c) => c.env.ASSETS.fetch(c.req.raw));',
     "for (const page of GUIDE_PAGES) app.get(page.path, (c) => c.html(renderGuideHtml(page)));\n"
     'app.get("*", (c) => c.env.ASSETS.fetch(c.req.raw));')

# Internal links: primary nav on every existing page, and the two claim pages.
edit("index.js", '<a href="/programs">Programs</a>',
     '<a href="/programs">Programs</a><a href="/va-guides">VA guides</a>', 9)
edit("index.js", '<div class="project-row"><p>Related guidance</p><a href="/va-claim-guide">',
     '<div class="project-row"><p>Related guidance</p><a href="/va-disability-calculator"><span>VA disability calculator</span><span aria-hidden="true">\\u2197</span></a><a href="/va-guides"><span>VA rating guides</span><span aria-hidden="true">\\u2197</span></a><a href="/va-claim-guide">')
edit("index.js", '<div class="project-row"><p>Related guidance</p><a href="/nexus-letter">',
     '<div class="project-row"><p>Related guidance</p><a href="/va-disability-calculator"><span>VA disability calculator</span><span aria-hidden="true">\\u2197</span></a><a href="/va-guides"><span>VA rating guides</span><span aria-hidden="true">\\u2197</span></a><a href="/nexus-letter">')

edit("index.js", '<a href="/programs" aria-current="page">Programs</a>',
     '<a href="/programs" aria-current="page">Programs</a><a href="/va-guides">VA guides</a>')

# MCP content types accept the new optional fields.
edit("mcp/build-content.mjs", "export interface PageSection {\n  heading: string;\n",
     "export interface PageTable {\n  caption: string;\n  head: string[];\n  rows: string[][];\n}\n\n"
     "export interface PageSection {\n  heading: string;\n  id?: string;\n  eyebrow?: string;\n  after?: string[];\n"
     "  widget?: boolean;\n  table?: PageTable;\n  moreTables?: PageTable[];\n")
edit("mcp/build-content.mjs", "  lastUpdated: string;\n  sections: PageSection[];\n",
     "  lastUpdated: string;\n  crumb?: string;\n  eyebrow?: string;\n  calculator?: boolean;\n  sections: PageSection[];\n")

# Sitemap and the WebMCP page allow-list.
paths = subprocess.check_output(
    ["node", "--input-type=module", "-e",
     "const {GUIDE_PAGES}=await import('./guides.js');console.log(GUIDE_PAGES.map(p=>p.path).join('\\n'))"],
    cwd=ROOT, text=True).split()
edit("public/sitemap.xml", "</urlset>",
     "".join(f"<url><loc>https://esbeincorporated.org{p}</loc><lastmod>2026-12-26</lastmod></url>" for p in paths) + "</urlset>")
edit("public/webmcp-tools.js", '"/programs", "/contact"];',
     '"/programs", "/contact", ' + ", ".join(f'"{p}"' for p in paths) + "];")
print(f"patched: {len(paths)} guide pages")

#!/usr/bin/env bash
# Build the no-bundle deploy stage for esbe-incorporated-site (README, 2026-10-23
# and 2026-12-26 notes). Writes only into OUT; deploys nothing.
#   tools/stage-deploy.sh OUT
#   cd OUT && npx wrangler@4 deploy --dry-run --outdir dist   # check
#   cd OUT && npx wrangler@4 deploy                           # publish (owner approval)
set -euo pipefail
out=${1:?usage: stage-deploy.sh OUT}
root=$(cd "$(dirname "$0")/.." && pwd)
[ ! -e "$out" ] || { echo "refusing: $out already exists" >&2; exit 1; }
mkdir -p "$out/src"
cp "$root"/index.js "$root"/guides.js "$root"/va-data.js "$root"/traks/*.mjs "$out/src/"
cp -R "$root/public" "$out/public"
python3 -I - "$root/wrangler.jsonc" "$out/wrangler.json" <<'PY'
import json, re, sys
cfg = json.loads(re.sub(r"^\s*//.*$", "", open(sys.argv[1]).read(), flags=re.M))
cfg.update(main="src/__traks_managed_entry.mjs", base_dir="src", no_bundle=True,
           find_additional_modules=True,
           rules=[{"type": "ESModule", "globs": ["**/*.js", "**/*.mjs"], "fallthrough": False}])
json.dump(cfg, open(sys.argv[2], "w"), indent=2)
PY
echo "staged $out"

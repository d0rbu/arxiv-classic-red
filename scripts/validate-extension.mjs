import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../extension/manifest.json", import.meta.url), "utf8"));
const css = await readFile(new URL("../extension/classic-red.css", import.meta.url), "utf8");

assert.equal(manifest.manifest_version, 2);
assert.equal(manifest.name, "arXiv Classic Red");
assert.deepEqual(
  manifest.browser_specific_settings.gecko.data_collection_permissions,
  { required: ["none"] }
);
assert.equal(manifest.content_scripts.length, 1);
assert.deepEqual(manifest.content_scripts[0].css, ["classic-red.css"]);
assert.equal(manifest.content_scripts[0].run_at, "document_start");

const matches = new Set(manifest.content_scripts[0].matches);
const permissions = new Set(manifest.permissions);
for (const pattern of [
  "*://arxiv.org/*",
  "*://*.arxiv.org/*",
  "*://arxiv.com/*",
  "*://*.arxiv.com/*"
]) {
  assert.ok(matches.has(pattern), `missing match pattern: ${pattern}`);
  assert.ok(permissions.has(pattern), `missing host permission: ${pattern}`);
}

assert.match(css, /#AE2A24/i, "CSS must include arXiv's classic red");
assert.match(css, /\.ds-site-header\b/, "CSS must target the live arXiv header class");
assert.doesNotMatch(css, /#1C1A17/i, "CSS should not preserve the new dark gray header color");

console.log("Static extension checks passed.");

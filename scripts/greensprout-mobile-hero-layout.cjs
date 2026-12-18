"use strict";
// Install only the responsive hero styles; do not overwrite the site's existing CSS.
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const root = process.cwd();
const cssPath = path.join(root, "src", "app", "globals.css");
const blockPath = path.join(__dirname, "greensprout-mobile-hero-layout.css");
const begin = "/* BEGIN GREENSPROUT MOBILE HERO LAYOUT */";
const end = "/* END GREENSPROUT MOBILE HERO LAYOUT */";
const fail = (msg) => { console.error(msg); process.exit(1); };

if (!fs.existsSync(path.join(root, "package.json")) || !fs.existsSync(cssPath)) {
  fail("Run this script from the GreenSprout project root (containing package.json and src/app/globals.css).");
}
const original = fs.readFileSync(cssPath, "utf8");
const block = fs.readFileSync(blockPath, "utf8").trim();
const expected = [".hero-section", ".hero-frame", ".hero-slide", ".investor-hero", ".services-hero", ".service-hero", ".industries-hero", ".industry-hero", ".lsp-hero"];
if (expected.some((token) => !original.includes(token))) {
  fail("The current stylesheet does not contain all expected GreenSprout hero classes. No changes were made.");
}
if (!block.startsWith(begin) || !block.endsWith(end)) fail("The patch CSS is incomplete. No changes were made.");
let base = original.replace(/^\uFEFF/, "");
const start = base.indexOf(begin);
const finish = base.indexOf(end);
if ((start === -1) !== (finish === -1) || (start !== -1 && finish < start) ||
    (start !== -1 && base.indexOf(begin, start + begin.length) !== -1) ||
    (finish !== -1 && base.indexOf(end, finish + end.length) !== -1)) {
  fail("The existing mobile hero patch markers are inconsistent. No changes were made.");
}
if (start !== -1) {
  base = base.slice(0, start) + base.slice(finish + end.length);
}
const next = base.trimEnd() + "\n\n" + block + "\n";
if (next === original) {
  console.log("Mobile hero layout is already installed; no changes needed.");
  process.exit(0);
}
const backupDir = fs.mkdtempSync(path.join(os.tmpdir(), "greensprout-mobile-hero-"));
const backup = path.join(backupDir, "globals.css");
fs.writeFileSync(backup, fs.readFileSync(cssPath));
fs.writeFileSync(cssPath, next, { encoding: "utf8" });
console.log("Installed mobile hero layout in src/app/globals.css (UTF-8 without BOM).");
console.log("Previous stylesheet backed up at: " + backup);
console.log("Run npm run dev to preview the mobile pages, then npm run build before pushing.");

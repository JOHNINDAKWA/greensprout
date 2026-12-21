/* Run from the GreenSprout project root, after extracting the patch. No package dependencies. */
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const root = process.cwd();
const oldPath = "/about/maggie-nyambura";
const newPath = "/about/margaret-nyambura-ochieng";
const oldFounderPage = "src/app/about/maggie-nyambura/page.tsx";
const newFounderPage = "src/app/about/margaret-nyambura-ochieng/page.tsx";
const pdfPath = "/docs/greensprout-hydroseeding-company-profile.pdf";
const name = "Margaret Nyambura Ochieng'";
const plan = new Map();

function exists(file) { return fs.existsSync(path.join(root, file)); }
function read(file) {
  if (plan.has(file)) return plan.get(file);
  if (!exists(file)) throw Error("Missing project file: " + file);
  return fs.readFileSync(path.join(root, file), "utf8").replace(/^\uFEFF/, "");
}
function edit(file, transform) { plan.set(file, transform(read(file))); }
function replaceRequired(source, from, to, file) {
  if (source.includes(to) && !source.includes(from)) return source;
  if (!source.includes(from)) throw Error("Could not find expected content in " + file + ": " + from);
  return source.replace(from, to);
}
function renameFounder(source) {
  return source.replaceAll("Maggie Nyambura", name)
    .replaceAll("Discover Maggie’s story", "Discover Margaret’s story")
    .replaceAll("Maggie has brought", "Margaret has brought")
    .replaceAll("Maggie's journey", "Margaret's journey")
    .replaceAll("Maggie can review", "Margaret can review");
}
function addImport(source, statement) {
  return source.includes(statement) ? source : statement + "\n" + source;
}
function addSection(file, marker) {
  edit(file, source => {
    if (source.includes("<CompanyProfileDownload")) return source;
    // Insertion deliberately targets an existing section, never replaces whole pages.
    const index = source.indexOf(marker);
    if (index === -1) throw Error("Could not find company-profile placement in " + file + ": " + marker);
    source = source.slice(0,index) + "<CompanyProfileDownload />\n    " + source.slice(index);
    return addImport(source, 'import { CompanyProfileDownload } from "@/components/documents/company-profile-download";');
  });
}

try {
  const project = JSON.parse(read("package.json"));
  if (project.name !== "greensprout-website") throw Error("Run this in the GreenSprout website project root.");
  for (const [file, size] of [
    ["public/docs/greensprout-hydroseeding-company-profile.pdf", 9383992],
    ["public/docs/greensprout-investment-brief.pdf", 3204697],
  ]) {
    if (!exists(file) || fs.statSync(path.join(root,file)).size !== size) throw Error("PDF missing or wrong size: " + file + ". Re-extract the ZIP.");
  }
  for (const file of ["src/components/documents/company-profile-download.tsx", "src/components/documents/company-profile-download.module.css", "src/data/company-profile.ts", "src/app/company-profile/page.tsx", "public/images/documents/greensprout-company-profile-cover.webp"]) {
    if (!exists(file)) throw Error("Patch file missing: " + file + ". Re-extract the ZIP.");
  }

  // Rename text, not the existing portrait asset filenames or the unrelated spa brand.
  edit("src/data/founder.ts", source => {
    if (!source.includes("Maggie Nyambura") && !source.includes(name)) throw Error("Founder data differs from the expected version.");
    return renameFounder(source).replaceAll(oldPath, newPath);
  });
  edit("src/app/about/page.tsx", renameFounder);
  if (exists(newFounderPage)) {
    const existing = read(newFounderPage);
    if (!existing.includes("FounderPage") || !existing.includes("founder.path")) throw Error("The proposed founder URL already has an unrelated page. Stop and review.");
    plan.set(newFounderPage, renameFounder(existing));
  } else {
    const existing = read(oldFounderPage);
    if (!existing.includes("FounderPage") || !existing.includes("founder.path")) throw Error("Could not locate existing founder page.");
    plan.set(newFounderPage, renameFounder(existing));
  }
  plan.set(oldFounderPage, 'import { permanentRedirect } from "next/navigation";\nimport { founder } from "@/data/founder";\n\nexport default function LegacyFounderPage() {\n  permanentRedirect(founder.path);\n}\n');

  // Keep the site-wide organization graph and canonical paths aligned.
  edit("src/lib/structured-data.ts", source => {
    source = replaceRequired(source, 'absoluteUrl("/about/maggie-nyambura#person")', 'absoluteUrl(founder.path + "#person")', "structured-data.ts");
    return addImport(source, 'import { founder } from "@/data/founder";');
  });
  edit("src/app/sitemap.ts", source => {
    source = replaceRequired(source, '"/about/maggie-nyambura"', 'founder.path', "sitemap.ts");
    source = addImport(source, 'import { founder } from "@/data/founder";');
    source = addImport(source, 'import { companyProfile } from "@/data/company-profile";');
    if (!source.includes("companyProfile.pdfPath")) source = replaceRequired(source, "...staticPaths,", "...staticPaths,\n    companyProfile.path,\n    companyProfile.pdfPath,", "sitemap.ts");
    return source;
  });

  edit("src/data/site.ts", source => {
    if (source.includes('"Company profile (PDF)"')) return source;
    return replaceRequired(source, '"Meet our founder", "Investors"', '"Meet our founder", "Company profile (PDF)", "Investors"', "site.ts");
  });
  edit("src/components/layout/site-footer.tsx", source => {
    source = addImport(source, 'import { founder } from "@/data/founder";');
    source = addImport(source, 'import { companyProfile } from "@/data/company-profile";');
    source = replaceRequired(source, 'if (label === "Meet our founder") return "/about/maggie-nyambura";', 'if (label === "Meet our founder") return founder.path;', "site-footer.tsx");
    if (!source.includes('download={companyProfile.filename}')) {
      source = replaceRequired(source, '{group.links.map((link) => <Link href={footerHref(link)} key={link}>{link}</Link>)}',
        '{group.links.map((link) => link === "Company profile (PDF)" ? <a key={link} href={companyProfile.pdfPath} download={companyProfile.filename}>{link}</a> : <Link href={footerHref(link)} key={link}>{link}</Link>)}', "site-footer.tsx");
    }
    return source;
  });

  // Place reusable sections exactly once without modifying the existing hero or menu.
  for (const [file, marker] of [
    ["src/app/page.tsx", '<section className="home-investor">'],
    ["src/app/about/page.tsx", '<section className="about-cta">'],
    ["src/app/services/page.tsx", '<section className="service-choice">'],
    ["src/app/industries/page.tsx", '<section className="industry-overview-cta">'],
    ["src/app/investors/page.tsx", '<section id="enquiry" className="investor-contact">'],
    ["src/app/contact/page.tsx", '<section className="contact-expect">'],
  ]) addSection(file, marker);

  edit("src/app/investors/page.tsx", source => {
    if (!source.includes('/docs/greensprout-investment-brief.pdf')) throw Error("Investor PDF link not found.");
    return source.replace("Download the original 18-page document", "Download the 18-page investment opportunity brief")
      .replace("THE ORIGINAL DOCUMENT · 18 PAGES", "PDF · 18 PAGES · 3.2 MB");
  });

  // The profile remains a normal crawlable, public static PDF, but browser requests
  // (including clicks from search results) receive the attachment response header.
  // Preserve the original investment brief's separate noindex/noarchive rule.
  edit("next.config.ts", source => {
    if (source.includes(pdfPath)) {
      if (!source.includes("Content-Disposition") || !source.includes("GreenSprout-Hydroseeding-Ltd-Company-Profile.pdf")) throw Error("The company profile already has a custom header rule. Review the Next config.");
      return source;
    }
    const headers = '      { source: "' + pdfPath + '", headers: [{ key: "Content-Disposition", value: \'attachment; filename="GreenSprout-Hydroseeding-Ltd-Company-Profile.pdf"\' }] },\n';
    const headersMethod = /\b(?:async\s+)?headers\s*\(\s*\)\s*\{\s*return\s*\[/;
    if (headersMethod.test(source)) {
      return source.replace(headersMethod, match => match + "\n" + headers);
    }
    if (/\bheaders\s*[:(]/.test(source)) throw Error("Custom Next headers are not in the expected form; review next.config.ts manually.");
    const marker = /const\s+nextConfig\s*:\s*NextConfig\s*=\s*\{/;
    if (!marker.test(source)) throw Error("Could not find the Next config object.");
    return source.replace(marker, match => match + "\n  async headers() {\n    return [\n" + headers + "    ];\n  },");
  });

  // Check everything before modifying any existing source files.
  const changed = [...plan].filter(([file, source]) => !exists(file) || fs.readFileSync(path.join(root,file),"utf8").replace(/^\uFEFF/,"") !== source);
  if (changed.length === 0) {
    console.log("GreenSprout company-profile patch is already installed.");
    process.exit(0);
  }
  const backup = fs.mkdtempSync(path.join(os.tmpdir(), "greensprout-company-profile-"));
  const originals = new Map();
  for (const [file] of changed) {
    const full = path.join(root,file);
    const original = exists(file) ? fs.readFileSync(full) : null;
    originals.set(file,original);
    if (original) {
      const dest = path.join(backup,file);
      fs.mkdirSync(path.dirname(dest),{recursive:true});
      fs.writeFileSync(dest,original);
    }
  }
  const written = [];
  try {
    for (const [file, source] of changed) {
      const full = path.join(root,file);
      fs.mkdirSync(path.dirname(full), { recursive: true });
      written.push(file);
      fs.writeFileSync(full, source, "utf8");
      console.log("Updated " + file);
    }
  } catch (error) {
    for (const file of written.reverse()) {
      const original = originals.get(file);
      const full = path.join(root,file);
      if (original !== null) fs.writeFileSync(full,original);
      else if (fs.existsSync(full)) fs.rmSync(full);
    }
    throw error;
  }
  console.log("\nPatch installed successfully. Source backups: " + backup);
  console.log("Run npm install and npm run build before pushing. Existing global CSS and hero designs were not changed.");
} catch (error) {
  console.error("Patch stopped: " + error.message);
  process.exitCode = 1;
}

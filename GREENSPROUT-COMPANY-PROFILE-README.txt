GREENSPROUT — COMPANY PROFILE AND FOUNDER UPDATE
December 2026

CONTENTS
- Exact 13-page uploaded company profile PDF (9.4 MB).
- Exact 18-page compressed investment brief PDF (3.2 MB), replacing the existing file.
- Responsive download sections with a real company profile cover preview, plus dedicated /company-profile page.
- One installer that updates the existing project source in place, preserving previous global CSS, header and mobile hero styling.
- Founder name: Margaret Nyambura Ochieng'. New canonical route /about/margaret-nyambura-ochieng; old route forwards permanently.
- Public direct PDF URL: /docs/greensprout-hydroseeding-company-profile.pdf, with attachment header. Sitemap includes this file and /company-profile.
- Existing separate noindex/noarchive rule for the investment brief retained.

INSTALL (PowerShell; run from project root)
  Set-Location "$HOME\Documents\Projects\greensprout"
  git status
  Expand-Archive -Path "$HOME\Downloads\greensprout-company-profile-founder-patch.zip" -DestinationPath "." -Force
  node .\scripts\greensprout-company-profile-patch.cjs
  npm install
  npm run dev

Review the pages on desktop/mobile and download both PDFs. Stop dev server with Ctrl+C.
  npm run build
  git status
  git add src public/docs public/images/documents next.config.ts scripts/greensprout-company-profile-patch.cjs GREENSPROUT-COMPANY-PROFILE-README.txt package-lock.json
  git commit -m "Update founder name and publish downloadable company profile"
  git push origin HEAD

If the installer reports an error, stop before building/pushing. It checks existing source markers and creates backups before updating existing code. Before extracting, make sure local work is committed/backed up. Existing PDF is intentionally overwritten by extraction.

TEST AFTER DEPLOYMENT
- /about and /about/margaret-nyambura-ochieng display the new name and existing story.
- /about/maggie-nyambura redirects to new path.
- Company profile section on Home, About, Solutions, Industries, Investors, Contact.
- /company-profile renders the landing page and downloads PDF; footer download works from every page.
- Investor download returns the compressed document (18 pages, 3,204,697 bytes).
- Read headers for the profile PDF using curl.exe -I:
  curl.exe -I https://www.greensprouthydroseeding.org/docs/greensprout-hydroseeding-company-profile.pdf
  Expected 200, application/pdf, Content-Disposition: attachment (with filename).
- /sitemap.xml contains the new founder URL, /company-profile and direct profile PDF URL.
- Submit sitemap and inspect the landing page and direct PDF in Google Search Console. Indexing/ranking is controlled by Google.

Both PDFs are unedited copies of uploads. The company profile itself lists greensprouthydroseeding@gmail.com, while the site uses greensprouthydroseedingltd@gmail.com. The investment PDF also retains its original contact details. Review these before public deployment if they need to change; the installer does not edit the document contents.

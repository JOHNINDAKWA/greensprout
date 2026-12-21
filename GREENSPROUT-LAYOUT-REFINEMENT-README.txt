GreenSprout — company profile cover and mobile homepage refinement

Requires the earlier company-profile founder patch.

Changes:
- Company profile cover maximum width increased from 320px to 390px on desktop.
- Cover-area padding reduced and dark edge removed by using a light panel backing.
- Mobile cover stays at 225px maximum width, with reduced padding.
- Homepage seven-image project-process section hidden only at widths of 760px or less.
- All other homepage sections and the desktop process section remain.
- Previous PDFs, sharing functions, founder page, global CSS and SEO are unchanged.

PowerShell from project root:
  Expand-Archive -Path "$HOME\Downloads\greensprout-layout-refinement-patch.zip" -DestinationPath "." -Force
  npm install
  npm run dev
  (Ctrl+C when done)
  npm run build
  git add src/app/page.tsx src/app/home-responsive.module.css src/components/documents/company-profile-download.tsx src/components/documents/company-profile-download.module.css GREENSPROUT-LAYOUT-REFINEMENT-README.txt package-lock.json
  git commit -m "Enlarge company profile cover and simplify mobile homepage"
  git push origin HEAD

Verify the cover on Home, About and the Company Profile page, and check that
the project-process section remains on desktop but is hidden on mobile.

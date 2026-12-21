GREENSPROUT: COMPANY PROFILE LINKS IN WEBSITE SHARES

Requires the earlier greensprout-company-profile-founder-patch to be installed.
This incremental patch replaces the shared button component, adds scoped styles,
and adds a small helper for constructing correctly encoded sharing URLs.
It does not replace the company profile PDF, site-wide CSS or any page content.

Install (PowerShell from the GreenSprout project directory):
  Expand-Archive -Path "$HOME\Downloads\greensprout-profile-sharing-patch.zip" -DestinationPath "." -Force
  npm install
  npm run build
  git add src/components/ui/share-actions.tsx src/components/ui/share-actions.module.css src/lib/share-links.ts GREENSPROUT-SHARING-README.txt package-lock.json
  git commit -m "Include company profile download in website shares"
  git push origin HEAD

Test on an actual deployed page:
- WhatsApp share icon prepares a message with the current page and direct PDF link.
- LinkedIn icon presents a caption. Copy caption, open LinkedIn and paste into the post before posting.
  LinkedIn accepts a single page URL in its standard share dialog; it does not automatically accept both links as a prefilled post.
- Native share includes both links in its message. The destination app controls how shared text is displayed.
- Ordinary copy page link and Facebook share remain unchanged.
- Sitemap: https://www.greensprouthydroseeding.org/sitemap.xml
- Direct profile PDF: https://www.greensprouthydroseeding.org/docs/greensprout-hydroseeding-company-profile.pdf

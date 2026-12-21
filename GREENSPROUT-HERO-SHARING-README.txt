GREENSPROUT — homepage slide navigation & founder social preview

Updates:
- Replaces numbered homepage slide selectors with three slim progress strips at the bottom of the image.
- Each active strip fills over seven seconds before advancing.
- Subtle previous/next arrows work on desktop and mobile; manual navigation resets progress.
- Small pause/play control, hover pause, keyboard focus stops auto-rotation, and reduced-motion preference respected.
- Existing photo-on-top mobile hero and desktop layouts unchanged.
- Founder page social metadata uses the approved illustrative field portrait, cropped to a wide 1200 x 630 JPEG.
- Existing on-page founder photos and structured Person portrait unchanged.
- The old numbered control CSS remains harmless and unused; global CSS not overwritten.

Install after the previous GreenSprout patches:
  cd "$HOME\Documents\Projects\greensprout"
  Expand-Archive -Path "$HOME\Downloads\greensprout-hero-sharing-refinement.zip" -DestinationPath "." -Force
  npm install
  npm run build
  git add src/components/home/hero-slider.tsx src/components/home/hero-slider.module.css src/app/about/margaret-nyambura-ochieng/page.tsx public/images/founder/margaret-nyambura-ochieng-field-share.jpg GREENSPROUT-HERO-SHARING-README.txt package-lock.json
  git commit -m "Add hero slide progress and landscape founder share image"
  git push origin HEAD

After deployment, use the direct founder URL for a new share:
  https://www.greensprouthydroseeding.org/about/margaret-nyambura-ochieng

Previously shared messages and Google short links may retain cached preview metadata. The website cannot force external platforms to refresh their cached previews instantly.

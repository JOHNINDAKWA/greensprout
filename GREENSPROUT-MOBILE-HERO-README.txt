GreenSprout mobile hero layout
=============================
Apply after the founder/panorama changes, from your project's root.

1. Extract this archive into the project root. Only the installer and its CSS
   source are supplied; no existing website files are overwritten by extraction.
2. Run: node .\scripts\greensprout-mobile-hero-layout.cjs
   This adds a marked media-query block to the end of src/app/globals.css,
   preserving earlier CSS updates, creating a backup in the OS temporary folder,
   and using UTF-8 without BOM. Running the installer again is safe.
3. Dependencies are unchanged. If a clean install is needed, run npm ci.
4. Run npm run dev, and review the homepage, /investors, /services, all individual
   services (including lawn care and sod installation), /industries, and all
   individual industries at <=900px. Check desktop separately.
5. Run npm run build, then commit and push only after it succeeds.

The initial hero is now a full-width 16:9 image and a forest-green text panel
on small screens. The first/home slider still rotates and has its original
manual slide selectors on the image. Each hero has one main action at the
bottom of the copy; the services overview uses its existing section link.
The investor image attribution remains visible. Desktop, About and Maggie's
profile, the mobile menu, original images, copy, SEO and forms remain unchanged.

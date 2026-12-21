export function buildShareLinks(origin: string, pathname: string, title: string, pdfPath: string) {
  const pageUrl = new URL(pathname, origin).href;
  const pdfUrl = new URL(pdfPath, origin).href;
  const profileText = `Download the GreenSprout company profile (PDF):\n${pdfUrl}`;
  const caption = `${title}\n\n${pageUrl}\n\n${profileText}`;

  return {
    pageUrl,
    pdfUrl,
    profileText,
    caption,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(caption)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
  };
}

import type { Metadata } from "next";

export const SITE_NAME = "GreenSprout Hydroseeding";
export const BUSINESS_NAME = "GreenSprout Hydroseeding Ltd";
export const HOME_TITLE = "Hydroseeding & Erosion Control Kenya | GreenSprout";
export const SITE_DESCRIPTION = "Hydroseeding, erosion control, lawn installation and land rehabilitation in Kenya. Request a GreenSprout site assessment or tailored project quotation.";
const productionDomain = "https://www.greensprouthydroseeding.org";

// Keep preview and development builds out of search; production has a safe public-domain fallback.
export const isPublicSite = process.env.VERCEL_ENV === "production" ||
  (!process.env.VERCEL_ENV && process.env.NODE_ENV === "production");
export const siteUrl = new URL(productionDomain);

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function pageMetadata({ title, description, path, kind = "website", image }: {
  title: string; description: string; path: string; kind?: "website" | "article"; image?: string;
}): Metadata {
  const fullTitle = path === "/" ? HOME_TITLE : `${title} | GreenSprout`;
  const card = image ? absoluteUrl(image) : absoluteUrl(`/api/share-card?path=${encodeURIComponent(path)}`);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: fullTitle, description, url: absoluteUrl(path), siteName: SITE_NAME,
      locale: "en_KE", type: kind,
      images: [{ url: card, alt: title, ...(!image ? { width: 1200, height: 630, type: "image/png" } : {}) }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [card] },
    robots: { index: isPublicSite, follow: isPublicSite, ...(isPublicSite ? { googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } } : {}) },
  };
}

import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";

import "./globals.css";
import { LeadIntentListener } from "@/components/seo/lead-intent-listener";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "@/lib/seo";

import { JsonLd } from "@/components/seo/json-ld";
import { siteGraph } from "@/lib/structured-data";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  // Indexing and canonical metadata are page-specific. Inheriting them here
  // would incorrectly mark the not-found page as indexable with a home canonical.
  description: SITE_DESCRIPTION,
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  applicationName: SITE_NAME,
};


export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#175329",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE" className={manrope.variable}>
      
      <body><JsonLd data={siteGraph}/><ScrollToTop /><LeadIntentListener />{children}</body>
    </html>
  );
}

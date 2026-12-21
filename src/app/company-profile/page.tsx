import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CompanyProfileDownload } from "@/components/documents/company-profile-download";
import styles from "@/components/documents/company-profile-download.module.css";
import { ButtonLink } from "@/components/ui/button-link";
import { JsonLd } from "@/components/seo/json-ld";
import { companyProfile } from "@/data/company-profile";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { breadcrumbs, businessId } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "GreenSprout Hydroseeding Ltd Company Profile PDF Download",
  description: companyProfile.description,
  path: companyProfile.path,
  image: companyProfile.cover,
});

export default function CompanyProfilePage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Company profile", path: companyProfile.path }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "DigitalDocument",
        "@id": absoluteUrl(companyProfile.path + "#document"),
        name: companyProfile.title,
        description: companyProfile.description,
        url: absoluteUrl(companyProfile.path),
        inLanguage: "en-KE",
        publisher: { "@id": businessId },
        encoding: {
          "@type": "MediaObject",
          contentUrl: absoluteUrl(companyProfile.pdfPath),
          encodingFormat: "application/pdf",
          contentSize: "9383992 bytes",
        },
      }} />
      <SiteHeader />
      <main>
        <CompanyProfileDownload standalone />
        <section className={styles.landingDetails} aria-labelledby="profile-contents">
          <div className={`page-shell ${styles.landingGrid}`}>
            <div>
              <p className="eyebrow">Inside the profile</p>
              <h2 id="profile-contents">A guide to our company and services.</h2>
              <p>Share the GreenSprout company profile with your project team, procurement department, business partners or clients. Contact us for current service availability and a quotation tailored to your site.</p>
              <ButtonLink href="/contact" label="Contact GreenSprout" variant="forest" />
            </div>
            <ul>
              <li><strong>Who we are</strong> Our purpose, expertise, project approach and growth direction.</li>
              <li><strong>Landscape and specialist solutions</strong> Lawn care, natural turf, hydroseeding, erosion control, integrated landscape establishment and land rehabilitation.</li>
              <li><strong>Consulting and project support</strong> Site assessments, planning, budgeting, coordination, supervision and aftercare guidance.</li>
              <li><strong>Get in touch</strong> Information to help clients start a conversation about their site and project needs.</li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

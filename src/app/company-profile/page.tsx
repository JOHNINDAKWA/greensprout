import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import Image from "next/image";
import Link from "next/link";
import { Download, FileText, Files, HardDrive } from "lucide-react";
import { photo } from "@/data/image-library";
import styles from "./profile-page.module.css";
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
      <main className={styles.page} id="main-content">
        <header className={`${styles.shell} ${styles.hero}`}>
          <div className={styles.copy}>
            <Link href="/about" className={styles.crumb}>About GreenSprout / Company profile</Link>
            <h1>Get to know GreenSprout.</h1>
            <p>Explore our company, specialist landscape and land rehabilitation solutions, project approach and consulting services across Kenya in our official company profile.</p>
            <div className={styles.meta}><span><FileText size={17}/> PDF document</span><span><Files size={17}/> {companyProfile.pages} pages</span><span><HardDrive size={17}/> {companyProfile.size}</span></div>
            <div className={styles.actions}><a href={companyProfile.pdfPath} download={companyProfile.filename} className={styles.button}><Download size={19}/> Download company profile</a><Link href="/about" className={styles.link}>Learn about GreenSprout</Link></div>
          </div>
          <div className={styles.coverStage}><a href={companyProfile.pdfPath} download={companyProfile.filename} className={styles.preview} aria-label="Download the GreenSprout company profile"><Image src={companyProfile.cover} alt="GreenSprout Hydroseeding Ltd company profile cover" width={990} height={1400} sizes="(max-width:900px) 265px,310px" className={styles.cover} priority/></a></div>
        </header>
        <section className={styles.inside}><div className={styles.shell}><div className={styles.insideHeader}><h2>Inside the company profile.</h2><p>Share this document with your project team, procurement department, business partners or clients.</p></div><div className={styles.insideGrid}>
          {[{title:"Who we are",image:photo.aboutHero,copy:"Our purpose, expertise, project approach and growth direction."},{title:"Landscape & specialist solutions",image:photo.hydroServiceHero,copy:"Lawn care, natural turf, hydroseeding, erosion control, landscape establishment and rehabilitation."},{title:"Consulting & project support",image:photo.siteAssessment,copy:"Site assessment, planning, budgets, coordination, supervision and aftercare guidance."},{title:"Working with us",image:photo.investorHero,copy:"Information to help clients begin a conversation about their project needs."}].map(item=><article key={item.title}><div className={styles.image}><Image src={item.image} alt="" fill sizes="(max-width:540px) 100vw,(max-width:900px) 50vw,320px"/></div><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}
        </div></div></section>
        <section className={styles.cta}><div className={styles.shell}><div><h2>Let’s talk about your project.</h2><p>Contact us for current service availability and a quotation tailored to your site.</p></div><Link href="/contact" className={styles.light}>Contact GreenSprout</Link></div></section>
      </main>
      <SiteFooter />
    </>
  );
}

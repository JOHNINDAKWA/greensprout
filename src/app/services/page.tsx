import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ProfileDownload, ServiceContact, serviceVisual } from "@/components/services/service-showcase";
import { coreServices } from "@/data/services";
import { companyProfile } from "@/data/company-profile";
import { photo } from "@/data/image-library";
import { pageMetadata } from "@/lib/seo";
import styles from "./service-design.module.css";

export const metadata:Metadata=pageMetadata({title:"Hydroseeding & Landscaping Services in Kenya",description:"Explore hydroseeding, erosion control, lawn care, natural turf installation and land rehabilitation services from GreenSprout in Kenya.",path:"/services",image:photo.landscapeEstate});

export default function ServicesPage(){
  return <><SiteHeader/><main id="main-content" className={styles.page}>
    <section className={styles.overviewHero}><div className={styles.container}><div className={styles.overviewTitle}><h1>Landscaping &amp;<br/> specialist land services</h1><p>From beautiful lawns to vegetation establishment and soil protection, we help you find the right solution for your site.</p></div><div className={styles.overviewPhoto}><Image src={photo.landscapeEstate} alt="Beautifully maintained green garden" fill priority sizes="100vw"/><div className={styles.overviewPhotoNote}><h2>Greener places. Healthier ground.</h2><Link href="#explore-services" className={styles.lightButton}>Explore our services</Link></div></div></div></section>
    <section className={styles.section} id="explore-services"><div className={styles.container}><div className={styles.listIntro}><h2>Our services</h2><p>Five services for homes, estates, institutions and larger developments.</p></div><div className={styles.overviewList}>{coreServices.map(service=>{const v=serviceVisual(service);return <article key={service.slug}><Link href={`/services/${service.slug}`} className={styles.listPhoto} aria-label={`Explore ${service.name}`}><Image src={v.image} alt="" fill sizes="(max-width:800px) 100vw,660px"/></Link><div className={styles.listCopy}><h3>{service.name}</h3><p>{v.intro}</p><Link href={`/services/${service.slug}`} className={styles.button}>Explore service</Link></div></article>})}</div></div></section>
    <section className={styles.pale}><div className={styles.container}><div className={styles.feature}><div className={styles.featurePhoto}><Image src={photo.siteAssessment} alt="Field assessment of ground conditions" fill sizes="(max-width:800px) 100vw,650px"/></div><div className={styles.featureCopy}><h2>Not sure which service you need?</h2><p>Start with a site assessment. We’ll review your ground, drainage, intended use and access before recommending the most appropriate solution.</p><div className={styles.actions}><Link className={styles.button} href="/quote?service=site-assessment">Book a site visit</Link><Link href="/consulting" className={styles.outline}>Explore consulting</Link></div></div></div></div></section>
    <ProfileDownload href={companyProfile.pdfPath} cover={companyProfile.cover} filename={companyProfile.filename}/>
    <ServiceContact/>
  </main><SiteFooter/></>;
}

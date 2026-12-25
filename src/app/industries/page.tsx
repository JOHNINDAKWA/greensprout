import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { IndustryCards } from "@/components/services/industry-showcase";
import { ServiceContact, ProfileDownload } from "@/components/services/service-showcase";
import { companyProfile } from "@/data/company-profile";
import { photo } from "@/data/image-library";
import { pageMetadata } from "@/lib/seo";
import common from "../company-pages.module.css";
import styles from "./industry-design.module.css";
export const metadata:Metadata=pageMetadata({title:"Landscaping & Revegetation for Kenyan Industries",description:"Vegetation establishment, erosion control and landscaping solutions for property, infrastructure, public-sector and conservation projects in Kenya.",path:"/industries"});
export default function IndustriesPage(){
 return <><SiteHeader/><main id="main-content" className={common.page}>
  <section className={styles.overviewHero}><div className={common.narrow}><div className={styles.overviewGrid}><div className={styles.overviewImage}><Image src={photo.roadsideRevegetation} alt="Green roadside embankment and open landscape" fill priority sizes="(max-width:800px) 100vw,720px"/></div><div className={styles.overviewCopy}><h1>Industries we serve</h1><p>From homes and hospitality to major infrastructure, we tailor land and landscape services to your sector.</p><Link href="#explore-industries" className={common.button}>Explore industries</Link></div></div></div></section>
  <section id="explore-industries" className={styles.sectorBand}><div className={common.narrow}><div className={styles.bandHeader}><div><h2>The right solution for your sector</h2><p>Explore the services and site needs of each industry.</p></div></div><IndustryCards/></div></section>
  <section className={common.section}><div className={common.narrow}><div className={styles.featureGrid}><div className={styles.collage}><div className={styles.largePhoto}><Image src={photo.siteAssessment} alt="Assessment of field conditions" fill sizes="(max-width:800px) 100vw,640px"/></div><div className={styles.smallPhoto}><Image src={photo.erosionMatting} alt="Erosion control installation" fill sizes="(max-width:800px) 45vw,275px"/></div></div><div><h2>Different sites. The same care for the land.</h2><p>Every sector has its own requirements. We consider intended use, soil, water, access and realistic maintenance before choosing a solution.</p><ul className={styles.checks}><li><Check size={20}/>Site-based recommendations</li><li><Check size={20}/>Methods matched to scale and terrain</li><li><Check size={20}/>Clear responsibilities and care plans</li></ul><Link className={common.button} href="/consulting">Explore our approach</Link></div></div></div></section>
  <ProfileDownload href={companyProfile.pdfPath} cover={companyProfile.cover} filename={companyProfile.filename}/><ServiceContact quote="/quote"/>
 </main><SiteFooter/></>;
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Download, Leaf, ShieldCheck, Users, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { pageMetadata } from "@/lib/seo";
import { photo } from "@/data/image-library";
import { founder } from "@/data/founder";
import { companyProfile } from "@/data/company-profile";
import { navigation } from "@/data/site";
import styles from "../company-pages.module.css";

export const metadata: Metadata = pageMetadata({ title: "About GreenSprout Hydroseeding Kenya", description: "Meet GreenSprout Hydroseeding Ltd and founder Margaret Nyambura Ochieng'. Discover our approach to hydroseeding, land restoration, soil protection and site-based planning in Kenya.", path: "/about" });

const values = [
  {icon:Leaf,title:"The right solution",copy:"Choose methods that suit the land rather than forcing one approach onto every site."},
  {icon:ShieldCheck,title:"Clear responsibility",copy:"Agree on the scope, costs and responsibilities before work begins."},
  {icon:Users,title:"Working together",copy:"Keep clients, suppliers and contractors aligned throughout delivery."},
  {icon:MapPin,title:"Local understanding",copy:"Consider Kenya’s climate, ground conditions and practical client needs."},
];
const services = navigation.find(item=>item.label==="Solutions")?.children ?? [];

export default function AboutPage(){
  return <><SiteHeader/><main className={styles.page} id="main-content">
    <section className={styles.aboutHero}>
      <div className={styles.narrow}>
        <div className={styles.aboutHeroTitle}><div><h1>About GreenSprout</h1></div><p>A Kenyan company helping clients establish healthy landscapes and protect the land through practical, site-based solutions.</p></div>
        <div className={styles.aboutPanorama}><Image src={photo.aboutHero} alt="Nairobi skyline overlooking landscaped gardens" fill priority sizes="(max-width:800px) 100vw,1320px"/></div>
        <div className={styles.aboutHeroBand}><p>Fast green cover. Reliable soil protection.</p><Link href="/contact" className={styles.lightButton}>Talk to us</Link></div>
      </div>
    </section>
    <section className={styles.section}>
      <div className={styles.narrow}>
        <div className={styles.storyGrid}>
          <div className={styles.aboutCollage}>
            <div className={styles.collageLarge}><Image src={photo.siteAssessment} alt="Field assessment of vegetation and ground conditions" fill sizes="(max-width:800px) 100vw,600px"/></div>
            <div className={styles.collageSmall}><Image src={photo.soilSample} alt="Preparing soil samples for analysis" fill sizes="(max-width:800px) 40vw,280px"/></div>
          </div>
          <div className={styles.storyCopy}><h2>Good landscapes start with understanding the land.</h2><p>We help clients choose the right method for healthy grass, stable slopes and attractive grounds.</p><p>From the first site visit to implementation and aftercare, we bring together soil, drainage, grass selection and project planning.</p><ul className={styles.checks}><li><Check/>Advice based on the actual site</li><li><Check/>Solutions suited to climate and terrain</li><li><Check/>Support before, during and after delivery</li></ul><Link href="/consulting" className={styles.button}>Explore our approach</Link></div>
        </div>
      </div>
    </section>
    <section className={styles.valuesSection}><div className={styles.narrow}><div className={styles.valuesGrid}><div className={styles.valuesIntro}><h2>What guides our work</h2><p>Practical decisions, transparent communication and respect for the land.</p></div><div className={styles.valueList}>{values.map(({icon:Icon,title,copy})=><article key={title}><Icon size={30} strokeWidth={1.65} aria-hidden="true"/><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></div></section>
    <section className={styles.section}><div className={styles.narrow}><div className={styles.founderFeature}><div className={styles.founderFeatureImage}><Image src={photo.founderPortrait} alt={founder.name} fill sizes="(max-width:800px) 100vw,475px"/></div><div className={styles.founderFeatureCopy}><h2>Meet our founder</h2><h3>{founder.name}</h3><p className={styles.founderTitle}>{founder.role}</p><p>{founder.aboutSummary}</p><Link href={founder.path} className={styles.lightButton}>Read Margaret’s story</Link></div></div></div></section>
    <section className={styles.servicesSection}><div className={styles.narrow}><div className={styles.servicesAboutGrid}><div><h2>Our services</h2><p>Five core land and landscape services, supported by practical consulting and project planning.</p><Link href="/services" className={styles.button}>Explore all services</Link></div><div className={styles.aboutServiceList}>{services.map(item=><Link key={item.href} href={item.href}><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div></div></div></section>
    <section className={styles.documentSection}><div className={styles.narrow}><div className={styles.documentGrid}><div><h2>Download our company profile</h2><p>Get to know GreenSprout, our services and the approach behind our work.</p><a href={companyProfile.pdfPath} download={companyProfile.filename} className={styles.button}><Download size={19}/>Download PDF</a><Link href={companyProfile.path} className={styles.textLink}>View company profile</Link></div><Link href={companyProfile.path} className={styles.documentCover}><Image src={companyProfile.cover} alt="GreenSprout company profile cover" width={990} height={1400}/></Link></div></div></section>
    <section className={styles.endCta}><div className={styles.narrow}><div><h2>Let’s get your project started.</h2><p>Tell us about your site and we’ll recommend the next step.</p></div><Link href="/quote?service=site-assessment" className={styles.lightButton}>Request a site visit</Link></div></section>
  </main><SiteFooter/></>;
}

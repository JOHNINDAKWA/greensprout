import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download, FileText, Mail, Phone } from "lucide-react";
import { InvestorEnquiryForm } from "@/components/investors/investor-enquiry-form";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { photo } from "@/data/image-library";
import { companyProfile } from "@/data/company-profile";
import { pageMetadata } from "@/lib/seo";
import styles from "../company-pages.module.css";

export const metadata: Metadata = pageMetadata({
  title: "GreenSprout Investment Opportunity in Kenya",
  description: "Explore a potential investment or strategic partnership with GreenSprout in Kenya. Explore hydroseeding, lawn care, sod installation and specialist land services.",
  path: "/investors",
  image: photo.investorHero,
});
const landscaping = [
  {title:"Lawn care & maintenance",copy:"Professional care for established lawns and larger grounds.",image:photo.lawnMower,href:"/services/lawn-care-maintenance"},
  {title:"Sod installation & landscaping",copy:"Ground preparation and natural turf installation.",image:photo.sodHero,href:"/services/sod-installation-landscaping"},
];
const specialist = [
  {title:"Hydroseeding",copy:"Vegetation establishment on large or difficult sites.",href:"/services/hydroseeding"},
  {title:"Erosion control",copy:"Protect exposed soil, slopes and embankments.",href:"/services/erosion-control"},
  {title:"Land rehabilitation",copy:"Restore vegetation on disturbed ground.",href:"/services/land-rehabilitation"},
];
const investmentPlan = [
  {title:"Equipment & readiness",copy:"Work towards acquisition in early 2027, including configuration, spares, logistics and operator training.",image:photo.hydroHero},
  {title:"Demonstrations & validation",copy:"Prepare for initial demonstrations and client sites; document performance and refine delivery.",image:photo.siteAssessment},
  {title:"Market development",copy:"Follow up on 2027 enquiries and build relationships with developers, institutions and project partners.",image:photo.publicGrounds},
];
export default function InvestorsPage(){
  return <><SiteHeader/><main className={styles.page} id="main-content">
    <section className={styles.investorHero}><div className={styles.narrow}><div className={styles.investHeroTitle}><h1>Investment &amp;<br/> partnerships</h1><div><p>Partner with GreenSprout as we prepare to bring specialist hydroseeding to early clients in 2027.</p><Link href="#enquiry" className={styles.button}>Discuss an opportunity</Link></div></div>
      <div className={styles.investHeroPhoto}><Image src={photo.investorHero} alt="Illustrative photograph of business partners meeting" width={1344} height={756} priority sizes="100vw"/><div className={styles.investHeroPhotoCopy}><h2>Growing together in 2027</h2><p>Equipment acquisition, early client opportunities and operational readiness.</p></div></div>
    </div></section>
    <section id="opportunity" className={styles.section}><div className={styles.narrow}><div className={styles.storyGrid}><div className={styles.aboutCollage}><div className={styles.collageLarge}><Image src={photo.hydroEarthworks} alt="Hydroseeding application on prepared ground" fill sizes="(max-width:800px) 100vw,600px"/></div><div className={styles.collageSmall}><Image src={photo.hydroHero} alt="FINN hydroseeder reference equipment" fill sizes="(max-width:800px) 40vw,280px"/></div></div><div className={styles.storyCopy}><h2>From planning to a real start.</h2><p>We are already receiving interest from prospective clients seeking hydroseeding services in 2027. Two supporters are expected to help us secure equipment early in 2027.</p><p>Our focus now is equipment acquisition, operator readiness, site planning and converting these enquiries into delivery opportunities.</p><Link className={styles.button} href="#investment-plan">Explore our growth plan</Link></div></div></div></section>
    <section className={styles.investPortfolio}><div className={styles.narrow}><div className={styles.sectionTitle}><h2>Service portfolio</h2><Link href="/services" className={styles.textLink}>See all services</Link></div><div className={styles.portfolioGrid}>{landscaping.map(item=><article key={item.href}><Link href={item.href}><div className={styles.portfolioPhoto}><Image src={item.image} alt="" fill sizes="(max-width:800px) 100vw,650px"/></div><h3>{item.title}</h3></Link><p>{item.copy}</p></article>)}</div><div className={styles.specialistPanel}><div><h3>Specialist land services</h3><p>Investment can strengthen equipment and technical delivery for larger or more complex sites.</p></div><div className={styles.specialistLinks}>{specialist.map(item=><Link key={item.href} href={item.href}><h3>{item.title}</h3><p>{item.copy}</p></Link>)}</div></div></div></section>
    <section id="investment-plan" className={styles.section}><div className={styles.narrow}><div className={styles.sectionTitle}><div><h2>What we are building in 2027</h2><p>Investment and strategic partnerships can help turn early opportunities into dependable operations.</p></div></div><div className={styles.investmentSteps}>{investmentPlan.map((item,index)=><article key={item.title}><div className={styles.investmentStepPhoto}><Image src={item.image} alt="" fill sizes="(max-width:800px) 100vw,440px"/></div><div className={styles.investmentStepText}><span>{String(index+1).padStart(2,"0")}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></div></article>)}</div></div></section>
    <section className={styles.progressSection}><div className={styles.narrow}><div className={styles.progressGrid}><div><h2>Moving towards launch.</h2><p>With early client interest and expected equipment support, GreenSprout is moving beyond concept development and preparing for operational delivery.</p></div><dl><div><dt>Market interest</dt><dd>Prospective clients have expressed interest in hydroseeding in 2027.</dd></div><div><dt>Equipment</dt><dd>Two supporters are expected to assist with acquisition early in 2027.</dd></div><div><dt>Next steps</dt><dd>Confirm arrangements, prepare operators and sites, and agree project scopes and launch milestones.</dd></div></dl></div></div></section>
    <section className={styles.section}><div className={styles.narrow}><div className={styles.sectionTitle}><h2>Investment documents</h2></div><div className={styles.investDocuments}>
      <article className={styles.briefDoc}><FileText size={42} strokeWidth={1.5} aria-hidden="true"/><div><h3>Investment opportunity brief</h3><p>18 pages · Proposed expansion, investment plan and areas for discussion.</p><a className={styles.button} href="/docs/greensprout-investment-brief.pdf" download="GreenSprout-Hydroseeding-Investment-Opportunity-Brief.pdf"><Download size={17}/>Download investment brief</a><p className={styles.smallNote}>Preliminary brief. Confirm current figures and contact details with GreenSprout.</p></div></article>
      <article className={styles.profileDoc}><Link href={companyProfile.path} className={styles.secondaryCover}><Image src={companyProfile.cover} alt="GreenSprout company profile cover" width={990} height={1400}/></Link><div><h3>Company profile</h3><p>Explore our company, services and approach to project delivery.</p><a href={companyProfile.pdfPath} download={companyProfile.filename} className={styles.button}><Download size={17}/>Download profile</a><Link href={companyProfile.path} className={styles.textLink}>View profile</Link></div></article>
    </div></div></section>
    <section id="enquiry" className={styles.investorEnquiry}><div className={styles.narrow}><div className={styles.enquiryGrid}><div><h2>Let’s discuss your interest.</h2><p>Tell us what kind of involvement you are exploring. We can share our plans and discuss the next steps.</p><div className={styles.directContacts}><a href="tel:+254700355113"><Phone size={20}/>0700 355 113</a><a href="mailto:greensprouthydroseedingltd@gmail.com?subject=GreenSprout%20investment%20enquiry"><Mail size={20}/>Email GreenSprout</a></div></div><InvestorEnquiryForm/></div></div></section>
  </main><SiteFooter/></>;
}

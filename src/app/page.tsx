import Image from "next/image";
import Link from "next/link";
import { Check, Download, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HomeRevampHero } from "@/components/home/home-revamp-hero";
import { companyProfile } from "@/data/company-profile";
import { photo } from "@/data/image-library";
import { HOME_TITLE, SITE_DESCRIPTION, pageMetadata } from "@/lib/seo";
import styles from "./home-v2.module.css";

const assets = "/images/home-v2";
export const metadata = pageMetadata({ title: HOME_TITLE, description: SITE_DESCRIPTION, path: "/", image: photo.hydroHero });

const services = [
  { title: "Hydroseeding", href: "/services/hydroseeding", image: photo.hydroHero, copy: "Establish grass on large, bare or difficult terrain." },
  { title: "Lawn Care & Maintenance", href: "/services/lawn-care-maintenance", image: photo.lawnMower, copy: "Professional mowing and upkeep for lawns and larger grounds." },
  { title: "Sod Installation & Landscaping", href: "/services/sod-installation-landscaping", image: photo.sodHero, copy: "Natural turf and practical landscape preparation." },
  { title: "Erosion Control & Slope Protection", href: "/services/erosion-control", image: photo.erosionGabions, copy: "Manage runoff, protect exposed soil and coordinate suitable retaining works." },
  { title: "Land rehabilitation", href: "/services/land-rehabilitation", image: photo.landRehabilitation, copy: "Restore vegetation and stabilise disturbed land." },
];
const process = [
  {title:"Consult & assess",copy:"Discuss your needs and inspect the ground.",image:photo.projectCoordination},
  {title:"Plan & prepare",copy:"Agree on the method, costs and site preparation.",image:photo.soilPreparation},
  {title:"Carry out the work",copy:"Complete the agreed work and inspect the result.",image:photo.hydroEarthworks},
  {title:"Maintain & follow up",copy:"Get advice on watering and ongoing care.",image:photo.aftercareIrrigation},
];
const industries = [
  {title:"Homes & estates",copy:"Lawns, compounds and shared green spaces.",href:"/industries/property-hospitality",image:photo.landscapeEstate},
  {title:"Hotels & institutions",copy:"Attractive, manageable outdoor grounds.",href:"/industries/property-hospitality",image:photo.estateLawn},
  {title:"Roads & construction",copy:"Slope protection and site revegetation.",href:"/industries/infrastructure",image:`${assets}/slope-protection.webp`},
  {title:"Counties & large projects",copy:"Planning and oversight for public works.",href:"/industries/public-sector",image:photo.publicSector},
];
const capabilities = [
  {image:photo.siteAssessment,title:"Site assessment",copy:"Identify the ground conditions and risks."},
  {image:photo.projectPlanning,title:"Project planning",copy:"Define the method, quantities and budget."},
  {image:"/images/field/soil-core-sampling.webp",title:"Coordination",copy:"Organise suppliers, contractors and progress."},
  {image:photo.qualityInspection,title:"Quality checks",copy:"Inspect the work and guide handover."},
];
function Action({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}){
  return <Link href={href} className={light?styles.lightButton:styles.button}>{children}</Link>;
}
function TextLink({href,children}:{href:string;children:React.ReactNode}){
  return <Link href={href} className={styles.textLink}>{children}</Link>;
}

export default function Home(){
  return <>
    <SiteHeader/>
    <main className={styles.home} id="main-content">
      <HomeRevampHero/>
      <section id="solutions" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}><div><h2>Our services</h2><p>From a new lawn to a large land restoration project.</p></div><TextLink href="/services">View all services</TextLink></div>
          <div className={styles.serviceGrid}>{services.map(service=><article className={styles.service} key={service.href}><Link href={service.href} className={styles.serviceLink}><div className={styles.serviceImage}><Image src={service.image} alt="" fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 650px"/></div><div className={styles.serviceCopy}><h3>{service.title}</h3><p>{service.copy}</p><span className={styles.serviceMore}>Learn more</span></div></Link></article>)}</div>
        </div>
      </section>
      <section id="about" className={styles.difference}>
        <div className={styles.container}><div className={styles.split}><div className={styles.splitPhoto}><Image src={photo.grassSurvey} alt="Assessing grass and ground conditions" fill sizes="(max-width: 800px) 100vw, 650px"/></div><div className={styles.splitCopy}>
          <h2>Good landscapes start with the right groundwork.</h2>
          <p>We assess your site and recommend a solution that suits the land, your needs and your budget.</p>
          <ul className={styles.checkList}><li><Check/>Practical advice based on your site</li><li><Check/>Clear costs and responsibilities</li><li><Check/>Support from planning to maintenance</li></ul>
          <Action href="/quote?service=site-assessment" light>Book a site visit</Action>
        </div></div></div>
      </section>
      <section id="process" className={styles.section}><div className={styles.container}>
        <div className={styles.sectionHeading}><div><h2>How we work</h2><p>From the first conversation to a successful handover.</p></div></div>
        <ol className={styles.processGrid}>{process.map((step,index)=><li key={step.title}><div className={styles.processPhoto}><Image src={step.image} alt="" fill sizes="(max-width: 800px) 50vw, 320px"/></div><h3><span className={styles.stepNumber}>{index+1}.</span> {step.title}</h3><p>{step.copy}</p></li>)}</ol>
        <div className={styles.sectionAction}><Action href="/quote">Request a project quotation</Action></div>
      </div></section>
      <section id="industries" className={styles.industries}><div className={styles.container}>
        <div className={styles.sectionHeading}><div><h2>Who we work with</h2><p>Solutions for different sites, needs and scale.</p></div><TextLink href="/industries">All industries</TextLink></div>
        <div className={styles.industryGrid}>{industries.map(item=><article key={item.title}><Link href={item.href}><div className={styles.industryPhoto}><Image src={item.image} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 950px) 50vw, 320px"/></div><h3>{item.title}</h3></Link><p>{item.copy}</p></article>)}</div>
      </div></section>
      <section id="consulting" className={styles.section}><div className={styles.container}>
        <div className={styles.consultingGrid}>
          <div className={styles.consultingPhoto}><Image src={photo.soilSample} alt="Soil sample being examined before planting" fill sizes="(max-width: 800px) 100vw, 650px"/></div>
          <div className={styles.consultingCopy}>
            <h2>Landscaping &amp; land consulting</h2>
            <p>Make the right decisions before investing in your site. We help you assess the land, choose suitable methods and plan practical, cost-effective work.</p>
            <div className={styles.consultingTopics}><p><Check size={19} aria-hidden="true"/>Site surveys and soil-testing coordination</p><p><Check size={19} aria-hidden="true"/>Grass selection and project specifications</p><p><Check size={19} aria-hidden="true"/>Cost estimates, supervision and quality inspections</p></div>
            <Action href="/consulting">Explore consulting</Action>
          </div>
        </div>
      </div></section>
      <section className={styles.section}><div className={styles.container}>
        <div className={styles.sectionHeading}><div><h2>How we help</h2><p>Technical support at every stage of the project.</p></div><TextLink href="/consulting">Explore our capabilities</TextLink></div>
        <div className={styles.capabilityGrid}>{capabilities.map(({image,title,copy})=><article key={title} className={styles.capabilityCard}><Image src={image} alt="" fill sizes="(max-width: 800px) 50vw, 320px"/><div className={styles.capabilityShade}/><div className={styles.capabilityCopy}><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
      </div></section>
      <section className={styles.company}><div className={styles.container}><div className={styles.companyGrid}><div><h2>Get to know GreenSprout.</h2><p>Learn about our company, services and approach to projects in Kenya.</p><a className={styles.button} href={companyProfile.pdfPath} download={companyProfile.filename}><Download size={19} aria-hidden="true"/>Download company profile</a><TextLink href={companyProfile.path}>View company profile</TextLink></div><Link href={companyProfile.path} className={styles.profileCover}><Image src={companyProfile.cover} alt="GreenSprout company profile cover" width={990} height={1400}/></Link></div></div></section>
      <section className={styles.investors}><div className={styles.container}><div className={styles.investorGrid}><div><h2>Investment & partnerships</h2><p>Help us grow specialist vegetation and land restoration services in Kenya.</p></div><Action href="/investors">Explore the opportunity</Action></div></div></section>
      <section id="contact" className={styles.contact}><Image className={styles.contactPhoto} src={photo.estateLawn} alt="" fill sizes="100vw"/><div className={styles.contactShade}/><div className={styles.container}><div className={styles.contactGrid}><div><h2>Let’s talk about your site.</h2><p>Tell us what you need and we’ll recommend the best first step.</p></div><div className={styles.contactActions}><Action href="/quote" light>Get a quote</Action><a href="tel:+254700355113"><Phone size={20} aria-hidden="true"/>0700 355 113</a></div></div></div></section>
    </main>
    <SiteFooter/>
  </>;
}

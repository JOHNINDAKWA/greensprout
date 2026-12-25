import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { photo } from "@/data/image-library";
import { industries, type Industry } from "@/data/industries";
import { getService } from "@/data/services";
import { serviceVisual, ServiceContact } from "@/components/services/service-showcase";
import common from "@/app/company-pages.module.css";
import { SectorExamples } from "@/components/services/sector-examples";
import styles from "@/app/industries/industry-design.module.css";

const visuals:Record<string,{title:string;hero:string;detail:string;context:string;outcome:string;label:string}> = {
  "property-hospitality":{title:"Landscapes for places people use.",hero:photo.estateLawn,detail:photo.aftercareIrrigation,context:photo.landscapeEstate,outcome:photo.estateLawn,label:"Estates, hotels, schools & commercial grounds"},
  "infrastructure":{title:"Greener roads. More stable ground.",hero:photo.roadsideRevegetation,detail:photo.hydroEarthworks,context:photo.erosionMatting,outcome:photo.hydroSlope,label:"Roads, embankments & development sites"},
  "public-sector":{title:"Landscapes built for communities.",hero:photo.publicSector,detail:photo.qualityInspection,context:photo.siteAssessment,outcome:photo.publicGrounds,label:"Counties, institutions & community programmes"},
  "agriculture-conservation":{title:"Protect the land that sustains us.",hero:photo.agricultureConservation,detail:photo.soilSample,context:photo.grassSurvey,outcome:photo.landRehabilitation,label:"Soil protection, revegetation & conservation"},
};
export function industryVisual(industry:Industry){return visuals[industry.slug];}

export function IndustryCards({items=industries}:{items?:Industry[]}){
 return <div className={styles.sectorCards}>{items.map(industry=>{const v=industryVisual(industry);return <article key={industry.slug}><Link href={`/industries/${industry.slug}`} className={styles.sectorLink}><div className={styles.sectorPhoto}><Image src={v.hero} alt="" fill sizes="(max-width:650px) 100vw,330px"/></div><h3>{industry.name}</h3></Link><p>{v.label}</p><Link href={`/industries/${industry.slug}`} className={common.textLink}>Explore sector</Link></article>})}</div>;
}

export function IndustryShowcase({industry}:{industry:Industry}){
 const v=industryVisual(industry), others=industries.filter(i=>i.slug!==industry.slug);
 const support=industry.services.filter(i=>i.href.endsWith("site-assessment")||i.href.endsWith("project-support"));
 const offerings=industry.services.filter(i=>!support.includes(i));
 return <main id="main-content" className={common.page} data-industry={industry.slug}>
  <section className={styles.detailHero} data-variant={industry.slug}><div className={common.narrow}><div className={styles.breadcrumb}><Link href="/industries">Industries</Link><span>/</span><span>{industry.name}</span></div><div className={styles.heroComposition}><div className={styles.heroTitle}><div><h1>{industry.name}</h1><p>{v.title}</p></div><div><p>{industry.short}</p><Link className={common.button} href="/quote">Discuss your project</Link></div></div><div className={styles.heroPhoto}><Image src={v.hero} alt={v.label} fill priority sizes="100vw"/></div></div></div></section>
  <SectorExamples slug={industry.slug}/>
  <section className={common.section}><div className={common.narrow}><div className={styles.featureGrid}><div className={industry.slug==="property-hospitality"?styles.collage:styles.contextGallery}><div className={industry.slug==="property-hospitality"?styles.largePhoto:styles.contextPhoto}><Image src={v.context} alt="" fill sizes="(max-width:800px) 100vw,600px"/></div><div className={industry.slug==="property-hospitality"?styles.smallPhoto:styles.contextDetail}><Image src={v.detail} alt="" fill sizes="(max-width:800px) 45vw,270px"/></div></div><div><h2>{industry.contextTitle}</h2><p>{industry.challenge}</p><ul className={styles.checks}>{industry.priorities.map(item=><li key={item.title}><Check size={20}/><div><strong>{item.title}</strong><p>{item.copy}</p></div></li>)}</ul><Link className={common.button} href="/quote?service=site-assessment">Arrange a site assessment</Link></div></div></div></section>
  <section className={styles.serviceBand}><div className={common.narrow}><div className={styles.bandHeader}><div><h2>Services for your sector</h2><p>Choose the approach that fits your site.</p></div><Link href="/services" className={common.lightButton}>All services</Link></div><div className={styles.offeringGrid} data-count={offerings.length}>{offerings.map(item=>{const service=getService(item.href.split("/").at(-1)??"");return <article key={item.href}><Link href={item.href} className={styles.sectorLink}><div className={styles.offeringPhoto}><Image src={service?serviceVisual(service).image:v.context} alt="" fill sizes="(max-width:650px) 100vw,480px"/></div><h3>{item.title}</h3></Link><p>{item.copy}</p><Link href={item.href} className={common.textLink}>Explore service</Link></article>})}</div>{support.length>0&&<div className={styles.supportBox}><div><h3>Planning & technical support</h3><p>Assessment, coordination and delivery support are available as consulting services.</p></div><div>{support.map(item=><Link key={item.href} href={item.href} className={common.textLink}>{item.title}</Link>)}<Link href="/consulting" className={common.textLink}>Explore consulting</Link></div></div>}</div></section>
  <section className={styles.outcomeSection}><div className={common.narrow}><div className={styles.outcomeGrid}><div className={styles.outcomeCopy}><h2>{industry.outcomeTitle}</h2><ul className={styles.outcomeList}>{industry.outcomes.map(item=><li key={item}><Check size={20}/>{item}</li>)}</ul><Link className={common.lightButton} href="/quote">Discuss your site</Link></div><div className={styles.outcomePhoto}><Image src={v.outcome} alt="Landscape example relevant to the intended outcome" fill sizes="(max-width:800px) 100vw,670px"/></div></div></div></section>
  <section className={common.section}><div className={common.narrow}><div className={styles.relatedHeader}><h2>Other industries we support</h2><Link href="/industries" className={common.textLink}>All industries</Link></div><IndustryCards items={others}/></div></section>
  <ServiceContact quote="/quote"/>
 </main>;
}

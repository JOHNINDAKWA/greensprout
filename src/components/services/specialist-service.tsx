import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ClipboardCheck, MapPin, Sprout } from "lucide-react";
import { photo } from "@/data/image-library";
import type { Service } from "@/data/services";
import { erosionFaq, erosionMethods, erosionPhotos } from "@/data/erosion-control";
import styles from "./specialist-service.module.css";

export const specialistSlugs = ["landscape-establishment","site-assessment","project-support","erosion-control","land-rehabilitation"];
function Picture({src,alt="",className="",priority=false,sizes="(max-width:800px) 100vw, 60vw"}:{src:string;alt?:string;className?:string;priority?:boolean;sizes?:string}){
  return <div className={`${styles.picture} ${className}`}><Image src={src} alt={alt} fill sizes={sizes} priority={priority}/></div>;
}
function Intro({service,heading,children}:{service:Service;heading?:string;children?:React.ReactNode}){
 return <div className={styles.intro}><Link href="/services" className={styles.crumb}>Services / {service.name}</Link><h1>{heading??service.name}</h1><p>{service.short}</p><div className={styles.actions}><Link href={`/quote?service=${service.slug}`} className={styles.button}>Request a quotation <ArrowRight size={17}/></Link>{children}</div></div>;
}
function Benefits({service}:{service:Service}){
 return <ul className={styles.checks}>{service.benefits.map(text=><li key={text}><Check size={18} aria-hidden="true"/>{text}</li>)}</ul>;
}
function Process({service,heading,images=false}:{service:Service;heading:string;images?:boolean}){
 return <section className={`${styles.section} ${styles.shell}`}><h2>{heading}</h2><ol className={images?styles.photoSteps:styles.steps}>{service.process.map((step,i)=><li key={step.title}>{images&&<Picture src={service.processImages[i]} className={styles.stepPhoto}/>}<div className={styles.stepText}><span className={styles.stepIndex}>{String(i+1).padStart(2,"0")}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></div></li>)}</ol></section>;
}
function Uses({service}:{service:Service}){
 return <section className={styles.uses}><div className={styles.shell}><h2>Who it is for</h2><ul>{service.idealFor.map(text=><li key={text}><Check size={17}/>{text}</li>)}</ul></div></section>;
}
function Close({service}:{service:Service}){
 return <section className={styles.close}><div className={styles.shell}><div><h2>Let’s plan your site.</h2><p>Tell us where the site is, what needs attention and the result you want.</p></div><Link href={`/quote?service=${service.slug}`} className={styles.lightButton}>Request a quotation <ArrowRight size={18}/></Link></div></section>;
}

function Landscape({service}:{service:Service}){
 return <>
 <header className={`${styles.shell} ${styles.landscapeHero}`}><Intro service={service} heading="Establish a landscape that lasts."/><Picture src={photo.estateLawn} alt="Formal landscaped grounds with established lawn" priority className={styles.landscapePanorama}/></header>
 <section className={`${styles.shell} ${styles.section} ${styles.landscapeStory}`}><div><h2>From the ground up.</h2><p>{service.definition}</p>{service.explanation.map(p=><p key={p}>{p}</p>)}</div><div className={styles.landscapePair}><Picture src={photo.soilPreparation} alt="Ground preparation" /><Picture src={photo.aftercareIrrigation} alt="Watering established grass"/></div></section>
 <section className={styles.methodBand}><div className={styles.shell}><h2>Choose the right establishment method.</h2><div className={styles.methodGrid}><Link href="/services/hydroseeding"><Picture src={photo.hydroServiceHero}/><h3>Hydroseeding</h3><p>Seed and mulch application for suitable large and sloping sites.</p><span>Explore hydroseeding <ArrowRight size={16}/></span></Link><Link href="/services/sod-installation-landscaping"><Picture src={photo.sodDetail}/><h3>Natural turf installation</h3><p>An immediate green surface that needs appropriate rooting and aftercare.</p><span>Explore sod installation <ArrowRight size={16}/></span></Link></div></div></section>
 <Process service={service} heading="Your landscape, from brief to care" images/><Uses service={service}/><section className={`${styles.shell} ${styles.section} ${styles.benefitPanel}`}><h2>What the coordinated approach offers</h2><Benefits service={service}/></section>
 </>;
}

function Assessment({service}:{service:Service}){
 return <>
 <header className={`${styles.shell} ${styles.assessmentHero}`}><Picture src={photo.siteAssessment} alt="Illustration of a field site assessment" className={styles.assessmentPortrait} priority/><div><Intro service={service} heading="Understand your land before you invest."><Link href="/consulting#individual-services" className={styles.link}>Assessment options</Link></Intro><p className={styles.definition}>{service.definition}</p></div></header>
 <section className={`${styles.shell} ${styles.section}`}><div className={styles.headingRow}><h2>What we assess on site</h2><p>We use site observations and agreed measurements to inform the proposed approach.</p></div><div className={styles.assessmentCards}>{[{title:"Soil & vegetation",src:photo.soilSample,copy:"Soil condition, compaction, vegetation and potential establishment limitations."},{title:"Water & drainage",src:photo.waterAssessment,copy:"Water availability, surface runoff and drainage constraints."},{title:"Terrain & access",src:photo.grassSurvey,copy:"Slopes, approximate area, levels and access for the proposed work."}].map(c=><article key={c.title}><Picture src={c.src}/><div><h3>{c.title}</h3><p>{c.copy}</p></div></article>)}</div></section>
 <section className={styles.reportBand}><div className={styles.shell}><div><ClipboardCheck size={38} aria-hidden="true"/><h2>What you receive</h2>{service.explanation.map(p=><p key={p}>{p}</p>)}</div><Benefits service={service}/></div></section>
 <section className={`${styles.shell} ${styles.section}`}><h2>Choose the level of assessment</h2><div className={styles.priceGrid}><article><h3>On-site consultation</h3><p className={styles.price}>From KSh 15,000</p><p>Practical advice following a visit to understand the land and identify next steps.</p><Link className={styles.link} href="/consulting#individual-services">Compare consulting options</Link></article><article><h3>Detailed site survey</h3><p className={styles.price}>From KSh 25,000</p><p>More detailed assessment and agreed outputs to guide planning.</p><Link className={styles.link} href="/quote?service=site-assessment">Request an assessment</Link></article></div><p className={styles.note}>Travel and laboratory costs are agreed before booking. The exact scope and deliverables are confirmed in the quotation.</p></section>
 <Process service={service} heading="How a site assessment works"/><Uses service={service}/>
 </>;
}

function Support({service}:{service:Service}){
 return <>
 <header className={`${styles.shell} ${styles.supportHero}`}><Intro service={service} heading="Keep your landscape project on track."><Link className={styles.link} href="/consulting#coordination">Explore coordination</Link></Intro><div className={styles.supportCollage}><Picture src={photo.projectPlanning} alt="Project planning reference" priority/><Picture src={photo.qualityInspection} alt="Site quality inspection reference"/></div></header>
 <section className={styles.supportIntro}><div className={styles.shell}><h2>From a good plan to the work on the ground.</h2><div><p>{service.definition}</p>{service.explanation.map(p=><p key={p}>{p}</p>)}</div></div></section>
 <section className={`${styles.shell} ${styles.section}`}><div className={styles.headingRow}><h2>Support across the project lifecycle</h2><p>From defining the scope to handing over the finished work.</p></div><div className={styles.lifecycleGrid}>{[{title:"Planning",image:photo.projectPlanning,alt:"Project team reviewing a plan",steps:service.process.slice(0,2)},{title:"Delivery",image:photo.projectCoordination,alt:"Field team coordinating a site assessment",steps:service.process.slice(2,4)},{title:"Handover",image:photo.qualityInspection,alt:"Landscape quality inspection",steps:service.process.slice(4,6)}].map((phase,i)=><section key={phase.title} className={styles.lifecycleCard}><Picture src={phase.image} alt={phase.alt} className={styles.lifecyclePhoto} sizes="(max-width:700px) 100vw, 440px"/><div className={styles.lifecycleBody}><h3>{phase.title}</h3><ol start={i*2+1}>{phase.steps.map((step,j)=><li key={step.title}><span>{String(i*2+j+1).padStart(2,"0")}</span><div><h4>{step.title}</h4><p>{step.copy}</p></div></li>)}</ol></div></section>)}</div></section>
 <section className={styles.reportBand}><div className={styles.shell}><Picture src={photo.qualityInspection} alt="Inspection reference"/><div><h2>Clear responsibilities and quality checks</h2><Benefits service={service}/><Link href="/consulting#coordination" className={styles.link}>Explore coordination and fees</Link></div></div></section><Uses service={service}/>
 </>;
}

function Erosion({service}:{service:Service}){
 return <>
 <header className={`${styles.shell} ${styles.erosionNewHero}`}><div className={styles.erosionHeroCopy}><Intro service={service} heading="Soil erosion control & slope stabilisation in Kenya"><a className={styles.link} href="#erosion-methods">Explore the solutions <ArrowRight size={17}/></a></Intro></div><Picture src={erosionPhotos.gabions} alt="Stepped stone-filled gabion retaining structure beside a hillside" className={styles.erosionHeroPhoto} priority sizes="(max-width:900px) 100vw, 55vw"/></header>
 <section className={`${styles.shell} ${styles.section} ${styles.erosionDiagnostic}`}><Picture src={photo.erosionRunoff} alt="Runoff and disturbed exposed soil" sizes="(max-width:900px) 100vw, 45vw"/><div><h2>Protect the ground by addressing the cause.</h2><p>{service.definition}</p>{service.explanation.map(p=><p key={p}>{p}</p>)}</div></section>
 <section className={styles.methodBand} id="erosion-methods"><div className={styles.shell}><div className={styles.headingRow}><h2>Practical methods for Kenyan terrain</h2><p>We select methods according to the site. Local materials and labour are preferred where suitable; specialist work is coordinated when required.</p></div><div className={styles.erosionCards}>{erosionMethods.map(method=><article key={method.title}><Picture src={method.image} alt={method.alt} className={styles.erosionCardPhoto} sizes="(max-width:600px) 100vw, (max-width:1000px) 50vw, 420px"/><div className={styles.erosionCardCopy}><h3>{method.title}</h3><p>{method.copy}</p><dl><dt>Suitable for</dt><dd>{method.suitable}</dd><dt>Delivery approach</dt><dd>{method.delivery}</dd></dl></div></article>)}</div><p className={styles.note}>Method examples. Material availability, partner appointments and suitability are confirmed before booking.</p></div></section>
 <section className={`${styles.shell} ${styles.section} ${styles.erosionDecision}`}><div><h2>One site. Different levels of protection.</h2><p>Not every hillside needs gabions, and not every bare slope needs hydroseeding. We aim to recommend the least complex suitable solution.</p><Link href="/quote?service=erosion-control" className={styles.button}>Discuss your erosion problem <ArrowRight size={18}/></Link></div><div className={styles.decisionList}><article><h3>Surface erosion</h3><p>Stable ground with rain splash, shallow runoff or exposed soil: vegetation and surface protection may be sufficient once water movement is managed.</p></article><article><h3>Concentrated runoff</h3><p>Water cutting channels or washing material onto paths: assess drainage, discharge and the appropriate protective lining before revegetation.</p></article><article><h3>Possible slope instability</h3><p>Undercutting, cracking, movement or structures at risk: seek qualified civil or geotechnical assessment before excavation or construction. Planting alone is not a solution.</p></article></div></section>
 <Process service={service} heading="From site assessment to long-term protection"/><Uses service={service}/>
 <section className={`${styles.shell} ${styles.section} ${styles.erosionFaq}`}><div><h2>Common questions</h2><p>For homes, farms, estates and development sites, including the central Kenyan highlands.</p><Link href="/guides/when-does-a-slope-need-erosion-control" className={styles.link}>Read our erosion-control guide <ArrowRight size={16}/></Link><Link href="/services/site-assessment" className={styles.link}>Explore site assessments <ArrowRight size={16}/></Link></div><div>{erosionFaq.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
 </>;
}

function Rehabilitation({service}:{service:Service}){
 return <>
 <header className={`${styles.shell} ${styles.rehabHero}`}><Intro service={service} heading="Give disturbed land a path to recovery."/><div className={styles.rehabDiptych}><figure><Picture src={photo.erosionRunoff} alt="Disturbed ground reference" priority/><figcaption>Disturbed ground</figcaption></figure><figure><Picture src={photo.landRehabilitation} alt="Revegetated land reference" priority/><figcaption>Revegetation objective</figcaption></figure></div><p className={styles.note}>Illustrative site conditions, not before-and-after photographs of a GreenSprout project.</p></header>
 <section className={`${styles.shell} ${styles.section} ${styles.rehabStory}`}><div><h2>Restore function, not just appearance.</h2><p>{service.definition}</p>{service.explanation.map(p=><p key={p}>{p}</p>)}</div><Picture src={photo.agricultureConservation} alt="Conservation landscape reference"/></section>
 <section className={styles.recoveryBand}><div className={styles.shell}><h2>Recovery is a staged process.</h2><div className={styles.recoverySteps}>{service.process.map((step,i)=><article key={step.title}><span>{String(i+1).padStart(2,"0")}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></div></section>
 <Uses service={service}/><section className={`${styles.shell} ${styles.section} ${styles.benefitPanel}`}><div><Sprout size={36}/><h2>What restoration aims to achieve</h2><Link href="/industries/agriculture-conservation" className={styles.link}>Explore conservation solutions</Link></div><Benefits service={service}/></section>
 </>;
}

export function SpecialistService({service}:{service:Service}){
 return <main id="main-content" className={styles.page} data-specialist={service.slug}>
 {service.slug==="landscape-establishment"?<Landscape service={service}/>:service.slug==="site-assessment"?<Assessment service={service}/>:service.slug==="project-support"?<Support service={service}/>:service.slug==="erosion-control"?<Erosion service={service}/>:<Rehabilitation service={service}/>}
 <Close service={service}/>
 <section className={`${styles.shell} ${styles.related}`}><MapPin size={24} aria-hidden="true"/><div><h2>Need help selecting a service?</h2><p>Explore GreenSprout’s other services or speak to us about your site.</p></div><Link href="/services" className={styles.link}>Explore all services <ArrowRight size={17}/></Link></section>
 </main>;
}

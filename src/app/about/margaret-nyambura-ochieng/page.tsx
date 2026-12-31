import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Leaf, Users, Sprout } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { FounderVisionVideo } from "@/components/founder/founder-vision-video";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { photo } from "@/data/image-library";
import { founder } from "@/data/founder";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { breadcrumbs, businessId } from "@/lib/structured-data";
import styles from "../../company-pages.module.css";

const founderPageMetadata = pageMetadata({
  title: "Margaret Nyambura Ochieng' | Founder of GreenSprout Hydroseeding",
  description: "Meet Margaret Nyambura Ochieng', the founder of GreenSprout Hydroseeding Ltd, and discover her vision for hydroseeding, land restoration and sustainable landscapes in Kenya.",
  path: founder.path,
  image: photo.founderPortrait,
});
export const metadata: Metadata = {
  ...founderPageMetadata,
  openGraph: {...founderPageMetadata.openGraph,images:[{url:absoluteUrl(photo.founderPortrait),width:1004,height:1504,alt:founder.name}]},
};
const principles = [
  {icon:Sprout,title:"Innovation with purpose",copy:"Explore methods that establish vegetation and protect the soil."},
  {icon:Users,title:"People and partnerships",copy:"Bring together knowledge, experience and shared responsibility."},
  {icon:Leaf,title:"Respect for the land",copy:"Make decisions around the site, its conditions and future needs."},
];

export default function FounderPage(){
  return <>
    <JsonLd data={breadcrumbs([{name:"About GreenSprout",path:"/about"},{name:founder.name,path:founder.path}])}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"Person","@id":absoluteUrl(founder.path+"#person"),name:founder.name,jobTitle:"Founder",url:absoluteUrl(founder.path),image:absoluteUrl(photo.founderPortrait),worksFor:{"@id":businessId},description:founder.intro}}/>
    <SiteHeader/>
    <main className={styles.page} id="main-content">
      <section className={styles.founderHero}>
        <div className={styles.narrow}><div className={styles.founderHeroGrid}>
          <div className={styles.founderHeroCopy}><Link href="/about" className={styles.breadcrumb}>About GreenSprout / Our founder</Link><h1>{founder.name}</h1><p className={styles.role}>{founder.role}</p><p className={styles.founderLead}>A vision for greener landscapes, resilient soil and better ways to care for the land in Kenya.</p><a className={styles.button} href="#her-story">Her story</a></div>
          <div className={styles.founderPortrait}><Image src={photo.founderPortrait} alt={founder.name} fill sizes="(max-width:800px) 100vw,520px" priority/></div>
        </div></div>
      </section>
      <section id="her-story" className={styles.section}><div className={styles.narrow}><div className={styles.fieldStory}>
        <div className={styles.fieldPortrait}><Image src={photo.founderField} alt="Margaret Nyambura Ochieng in a hard hat and high-visibility workwear" fill sizes="(max-width:800px) 100vw,640px"/></div>
        <div className={styles.editorialBody}><h2>From an idea to a purpose.</h2><p>{founder.opening[0]}</p><p>{founder.opening[1]}</p><p>{founder.opening[2]}</p></div>
      </div></div></section>
      <section className={styles.founderStoryBand}><div className={styles.narrow}><div className={styles.biographyGrid}>
        <div className={styles.standingPhoto}><Image src={photo.founderStanding} alt="Margaret Nyambura Ochieng' standing beside a stool" fill sizes="(max-width:800px) 100vw,420px"/></div>
        <div className={styles.biographyCopy}><h2>One vision. A shared commitment.</h2><p>{founder.team[0]}</p><p>{founder.team[1]}</p><Link href="/about" className={styles.textLink}>Learn about GreenSprout</Link></div>
      </div></div></section>
      <section className={styles.section}><div className={styles.narrow}><div className={styles.womenGrid}>
        <div><h2>Creating space for new possibilities.</h2><p>{founder.women[0]}</p><p>{founder.women[1]}</p></div>
        <div className={styles.reflectionPhoto}><Image src={photo.founderReflection} alt="Margaret Nyambura Ochieng' in a blue suit" fill sizes="(max-width:800px) 100vw,370px"/></div>
      </div></div></section>
      <section className={styles.founderVision}><FounderVisionVideo/><div className={styles.narrow}><div className={styles.visionIntro}><h2>Building for the long term.</h2><p>{founder.vision}</p></div><div className={styles.principles}>{principles.map(({icon:Icon,title,copy})=><article key={title}><Icon size={37} strokeWidth={1.5} aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></article>)}</div><div className={styles.visionActions}><Link href="/contact" className={styles.lightButton}>Connect with GreenSprout</Link><Link href="/investors" className={styles.whiteLink}>Investment & partnerships</Link></div></div></section>
    </main><SiteFooter/>
  </>;
}

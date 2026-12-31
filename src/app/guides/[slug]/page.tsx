import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { breadcrumbs, businessId } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getGuide, guides } from "@/data/guides";
import { ShareActions } from "@/components/ui/share-actions";
import { GuideCards } from "@/components/guides/guide-cards";
import styles from "../guides-design.module.css";
export function generateStaticParams(){return guides.map(guide=>({slug:guide.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const guide=getGuide((await params).slug);return guide?pageMetadata({title:guide.title,description:guide.summary,path:`/guides/${guide.slug}`,kind:"article",image:guide.image}):{};}
export default async function GuidePage({params}:{params:Promise<{slug:string}>}){
 const guide=getGuide((await params).slug);if(!guide)notFound();
 const others=guides.filter(item=>item.slug!==guide.slug);
 const related=[...others.filter(item=>item.category===guide.category),...others.filter(item=>item.category!==guide.category)].slice(0,3);
 return <><JsonLd data={breadcrumbs([{name:"Guides & Advice",path:"/guides"},{name:guide.title,path:`/guides/${guide.slug}`}])}/><JsonLd data={{"@context":"https://schema.org","@type":"Article",headline:guide.title,description:guide.summary,image:absoluteUrl(guide.image),mainEntityOfPage:absoluteUrl(`/guides/${guide.slug}`),publisher:{"@id":businessId},inLanguage:"en-KE"}}/><SiteHeader/><main id="main-content" className={styles.page}>
 <header className={`${styles.shell} ${styles.articleHeader}`}><Link href="/guides" className={styles.back}><ArrowLeft size={17}/> All guides</Link><div className={styles.articleHero}><div><span className={styles.category}>{guide.category}</span><h1>{guide.title}</h1><p>{guide.summary}</p></div><div className={styles.heroPhoto}><Image src={guide.image} alt="" fill priority sizes="(max-width:800px) 100vw,56vw"/></div></div></header>
 <div className={`${styles.shell} ${styles.articleLayout}`}><aside className={styles.contents}><nav aria-label="In this article"><h2>In this article</h2><ol>{guide.sections.map((section,index)=><li key={section.heading}><a href={`#section-${index+1}`}>{section.heading}</a></li>)}</ol></nav><Link href="/guides" className={styles.readLink}>Browse all guides</Link></aside>
 <article className={styles.articleBody}><p className={styles.lead}>{guide.intro}</p>{guide.sections.map((section,index)=><section id={`section-${index+1}`} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</section>)}{guide.sources&&<aside className={styles.sources}><h2>Further reading</h2><p>General technical references used to prepare this guide. Your site may need a different approach for its climate, soil and use.</p><ul>{guide.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul></aside>}<ShareActions label="Share this guide"/><div className={styles.advice}><h2>Want advice for your site?</h2><p>Send us the location and the result you are aiming for. We can recommend the right first step.</p><div className={styles.serviceLinks}><Link href="/services/hydroseeding">Hydroseeding</Link><Link href="/services/erosion-control">Erosion control</Link></div><Link href="/quote" className={styles.greenButton}>Ask GreenSprout</Link></div></article></div>
 <section className={`${styles.shell} ${styles.related}`}><div className={styles.relatedHeading}><h2>More useful reads</h2><Link href="/guides" className={styles.readLink}>View all guides</Link></div><GuideCards items={related}/></section></main><SiteFooter/></>;
}

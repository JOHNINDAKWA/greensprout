import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { GuideCards } from "@/components/guides/guide-cards";
import { guides } from "@/data/guides";
import styles from "./guides-design.module.css";
export const metadata: Metadata = pageMetadata({title:"Hydroseeding, Lawn Care & Erosion Control Guides",description:"Learn about hydroseeding, soil preparation, grass establishment, slope protection and aftercare with practical GreenSprout guides for Kenya.",path:"/guides"});
export default function GuidesPage(){
 return <><SiteHeader/><main id="main-content" className={styles.page}><header className={`${styles.shell} ${styles.indexIntro}`}><h1>Guides &amp; advice</h1><p>Practical advice on growing healthy grass, preparing your site and protecting the soil in Kenya.</p></header><section className={`${styles.shell} ${styles.indexGrid}`} aria-label="All guides"><GuideCards items={guides}/></section><section className={styles.helpBand}><div className={styles.shell}><div><h2>Every site has its own questions.</h2><p>Tell us what you are working on. We can help you find the right next step.</p></div><Link href="/quote" className={styles.lightButton}>Tell us about your site</Link></div></section></main><SiteFooter/></>;
}

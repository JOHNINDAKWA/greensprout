import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { QuoteForm } from "@/components/quote/quote-form";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { photo } from "@/data/image-library";
import styles from "@/app/enquiry-design.module.css";
export const metadata: Metadata = pageMetadata({ title: "Request a Hydroseeding or Landscaping Quote", description: "Request a site-based quote for hydroseeding, erosion control, lawn care, turf installation or land rehabilitation in Kenya.", path: "/quote" });
export default async function QuotePage({searchParams}:{searchParams:Promise<{service?:string;method?:string}>}){
 const {service="not-sure",method}=await searchParams;
 return <><SiteHeader/><main id="main-content" className={styles.page}>
  <section className={styles.quoteHero}><div className={styles.wrap}><div><h1>Request a quotation.</h1><p>Share the details of your project and we’ll recommend the right next step.</p></div><p>Not sure what service to choose? Select “Help me choose”. No payment is taken on this page.</p></div></section>
  <section className={styles.quoteArea}><div className={styles.wrap}><div className={styles.quoteGrid}><div className={styles.formCard}><QuoteForm key={`${service}-${method??"help"}`} initialService={service} initialMethod={method}/></div><aside className={styles.quoteSide}><div className={styles.quotePhoto}><Image src={photo.lawnDetail} alt="Established lawn under care" fill sizes="(max-width:800px) 100vw,400px"/></div><div className={styles.quoteSideCopy}><h2>What happens next?</h2><ol><li>We review your site details and may ask for photos or plans.</li><li>We recommend a service, consultation or assessment.</li><li>We agree the scope and cost before you commit.</li></ol><div className={styles.quoteRates}><strong>Consulting fees</strong><p>Phone or online advice: KSh 5,000. On-site consultation: from KSh 15,000. Technical site survey: from KSh 25,000. Travel and testing are confirmed separately.</p><Link href="/consulting#individual-services" className={styles.link}>View consulting rates</Link></div><div className={styles.direct}><h3>Prefer to talk?</h3><a className={styles.link} href="tel:+254700355113">0700 355 113</a><a className={styles.link} href="https://wa.me/254700355113">Chat on WhatsApp</a><a className={styles.link} href="mailto:greensprouthydroseedingltd@gmail.com">Email GreenSprout</a></div></div></aside></div></div></section>
 </main><SiteFooter/></>;
}

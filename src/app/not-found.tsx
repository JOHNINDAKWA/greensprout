import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { photo } from "@/data/image-library";
import styles from "./not-found.module.css";
export default function NotFound(){
 return <><SiteHeader/><main id="main-content" className={styles.page}><div className={styles.shell}><div className={styles.copy}><p className={styles.code}>404 · Page not found</p><h1>Let’s get you back on the right path.</h1><p>The page you’re looking for may have moved or is no longer available.</p><div className={styles.actions}><Link href="/" className={styles.button}>Back to homepage <ArrowRight size={17}/></Link><Link href="/services" className={styles.link}>Explore all services</Link></div><div className={styles.links}><Link href="/guides">Guides &amp; advice</Link><Link href="/contact">Contact us</Link><Link href="/quote">Get a quote</Link></div></div><div className={styles.photo}><Image src={photo.estateLawn} alt="A landscaped estate lawn with garden paths" fill sizes="(max-width:800px) 100vw,50vw"/></div></div></main><SiteFooter/></>;
}

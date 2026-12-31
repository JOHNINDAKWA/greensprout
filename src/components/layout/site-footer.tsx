import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { companyProfile } from "@/data/company-profile";
import { founder } from "@/data/founder";
import { socialProfiles } from "@/data/site";
import { ShareActions } from "@/components/ui/share-actions";
import styles from "./site-chrome.module.css";

const services = [
  ["Hydroseeding", "/services/hydroseeding"],
  ["Erosion control & slope protection", "/services/erosion-control"],
  ["Lawn care & maintenance", "/services/lawn-care-maintenance"],
  ["Sod installation & landscaping", "/services/sod-installation-landscaping"],
  ["Land rehabilitation", "/services/land-rehabilitation"],
];
const consulting = [
  ["Explore consulting", "/consulting"],
  ["Site assessment", "/services/site-assessment"],
  ["Project coordination & supervision", "/services/project-support"],
  ["Consulting packages", "/consulting#packages"],
];
const company = [
  ["About GreenSprout", "/about"],
  ["Our founder", founder.path],
  ["Industries", "/industries"],
  ["Guides & advice", "/guides"],
  ["Investors", "/investors"],
  ["Company profile", companyProfile.path],
];

export function SiteFooter() {
  return <footer className={`${styles.footer} ${styles.footerPremium}`}>
    <div className={styles.chromeContainer}>
      <div className={styles.footerLead}><div><h2>Let’s find the right solution for your land.</h2><p>From beautiful grounds to practical soil protection across Kenya.</p></div><div className={styles.footerLeadActions}><Link href="/quote" className={styles.footerCta}>Request a quotation <ArrowRight size={18} aria-hidden="true"/></Link><Link href="/contact" className={styles.footerTalk}>Talk to our team <ArrowUpRight size={15} aria-hidden="true"/></Link></div></div>
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <Link href="/" className={styles.footerLogo} aria-label="GreenSprout home"><Image src="/brand/greensprout-logo.png" alt="GreenSprout Hydroseeding" width={110} height={102}/></Link>
          <p>Fast green cover. Reliable soil protection.</p>
          <div className={styles.socials}>
            <a href={socialProfiles.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram aria-hidden="true" /></a>
            <a href={socialProfiles.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
            <a href="https://wa.me/254700355113" aria-label="WhatsApp"><FaWhatsapp aria-hidden="true" /></a>
          </div>
        </div>
        <nav className={styles.footerGroup} aria-label="Footer services"><h2>Services</h2>{services.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}<Link className={styles.footerGroupMore} href="/services">Explore All Services <ArrowRight size={14}/></Link></nav>
        <nav className={styles.footerGroup} aria-label="Footer consulting"><h2>Consulting</h2>{consulting.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}<Link className={styles.footerGroupMore} href="/quote?service=site-assessment">Request a site visit <ArrowRight size={14}/></Link></nav>
        <nav className={styles.footerGroup} aria-label="Footer company"><h2>Company</h2>{company.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}<a href={companyProfile.pdfPath} download={companyProfile.filename} className={styles.footerGroupMore}><Download size={15}/> Download profile (PDF)</a></nav>
      </div>
      <div className={styles.footerContactBand}>
        <a href="tel:+254700355113"><Phone size={20} aria-hidden="true"/><span><small>Call us</small><strong>0700 355 113</strong></span></a>
        <a href="mailto:greensprouthydroseedingltd@gmail.com"><Mail size={20} aria-hidden="true"/><span><small>Email</small><strong>Email GreenSprout</strong></span></a>
        <a href="https://wa.me/254700355113"><FaWhatsapp aria-hidden="true"/><span><small>WhatsApp</small><strong>Chat with us</strong></span></a>
        <div><MapPin size={20} aria-hidden="true"/><span><small>Service area</small><strong>Kenya · by arrangement</strong></span></div>
      </div>
      <div className={styles.footerBottom}><p>© {new Date().getFullYear()} GreenSprout Hydroseeding Ltd.</p><div><details className={styles.shareDetails}><summary>Share this page</summary><ShareActions label="Share options" /></details><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="#top">Back to top ↑</a></div></div>
    </div>
  </footer>;
}

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { companyProfile } from "@/data/company-profile";
import { founder } from "@/data/founder";
import { socialProfiles } from "@/data/site";
import { ShareActions } from "@/components/ui/share-actions";
import styles from "./site-chrome.module.css";

const services = [
  ["Hydroseeding", "/services/hydroseeding"],
  ["Erosion control", "/services/erosion-control"],
  ["Lawn care", "/services/lawn-care-maintenance"],
  ["Sod & landscaping", "/services/sod-installation-landscaping"],
  ["Land rehabilitation", "/services/land-rehabilitation"],
];

const company = [
  ["About us", "/about"],
  ["Consulting", "/consulting"],
  ["Our founder", founder.path],
  ["Industries", "/industries"],
  ["Guides & advice", "/guides"],
  ["Investors", "/investors"],
];

export function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={styles.chromeContainer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <Link href="/" className={styles.footerLogo} aria-label="GreenSprout home">
            <Image src="/brand/greensprout-logo.png" alt="GreenSprout Hydroseeding" width={110} height={102} />
          </Link>
          <p>Hydroseeding, erosion control and landscaping in Kenya.</p>
          <div className={styles.socials}>
            <a href={socialProfiles.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram aria-hidden="true" /></a>
            <a href={socialProfiles.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
            <a href="https://wa.me/254700355113" aria-label="WhatsApp"><FaWhatsapp aria-hidden="true" /></a>
          </div>
        </div>
        <div className={styles.footerGroup}>
          <h2>Services</h2>
          {services.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
        <div className={styles.footerGroup}>
          <h2>Company</h2>
          {company.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <a href={companyProfile.pdfPath} download={companyProfile.filename}>Company profile (PDF)</a>
        </div>
        <div className={styles.footerGroup}>
          <h2>Contact</h2>
          <a className={styles.footerContact} href="tel:+254700355113"><Phone size={15} aria-hidden="true" />0700 355 113</a>
          <a className={styles.footerContact} href="mailto:greensprouthydroseedingltd@gmail.com"><Mail size={15} aria-hidden="true" />Email GreenSprout</a>
          <Link href="/quote">Request a quote</Link>
          <Link href="/contact">Contact us</Link>
          <details className={styles.shareDetails}><summary>Share this page</summary><ShareActions label="Share options" /></details>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>© {new Date().getFullYear()} GreenSprout Hydroseeding Ltd.</p>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="#top">Back to top</a></div>
      </div>
      <p className={styles.disclaimer}><a href="/images/home-v2/credits.html">Image sources</a> · Reference images do not represent completed GreenSprout projects or owned equipment.</p>
    </div>
  </footer>;
}

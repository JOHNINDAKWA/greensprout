import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ContactForm } from "@/components/contact/contact-form";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SocialLinks } from "@/components/ui/social-links";
import { photo } from "@/data/image-library";
import styles from "@/app/enquiry-design.module.css";
export const metadata: Metadata = pageMetadata({ title: "Contact GreenSprout Hydroseeding Kenya", description: "Contact GreenSprout for hydroseeding, erosion control, lawn care and landscape projects in Kenya. Call 0700 355 113 or request a site assessment.", path: "/contact" });
export default function ContactPage(){
 return <><SiteHeader/><main id="main-content" className={styles.page}>
  <section className={styles.contactIntro}><div className={styles.wrap}><div className={styles.contactTop}><div><h1>Contact us.</h1><p>Have a site in mind or a question about our services? Send us a message or speak directly with GreenSprout.</p></div><div className={styles.contactPhoto}><Image src={photo.landscapeEstate} alt="An established green residential lawn" fill priority sizes="(max-width:800px) 100vw,650px"/></div></div></div></section>
  <section id="enquiry" className={styles.contactArea}><div className={styles.wrap}><div className={styles.contactGrid}>
   <aside className={styles.rail} id="contact-methods"><h2>Talk to GreenSprout</h2><p>Choose the channel that suits you.</p>
    <a className={styles.channel} href="tel:+254700355113"><Phone size={22}/><div><span>Phone</span><strong>0700 355 113</strong></div></a>
    <a className={styles.channel} href="https://wa.me/254700355113"><FaWhatsapp size={23}/><div><span>WhatsApp</span><strong>Send a message</strong></div></a>
    <a className={styles.channel} href="mailto:greensprouthydroseedingltd@gmail.com"><Mail size={22}/><div><span>Email</span><strong>greensprouthydroseedingltd@gmail.com</strong></div></a>
    <div className={styles.channel}><MapPin size={22}/><div><span>Service area</span><strong>Kenya</strong></div></div>
    <div className={styles.railBottom}><h3>Follow us</h3><p>Find GreenSprout updates and landscaping insights.</p><SocialLinks/></div>
   </aside>
   <div className={styles.formCard}><h2>Send an enquiry</h2><p>Share what you know about your site. Fields marked * are required.</p><ContactForm/></div>
  </div></div></section>
  <section className={styles.contactClosing}><div className={styles.wrap}><div><h2>Ready for a project quotation?</h2><p>Tell us your project size, preferred service and when you need it.</p></div><Link className={styles.button} href="/quote">Get a quote</Link></div></section>
  <section className={styles.section}><div className={styles.wrap}><div className={styles.head}><div><h2>Get to know GreenSprout.</h2><p>Discover our services and approach to landscape establishment.</p></div><Link className={styles.outline} href="/company-profile">View company profile</Link></div></div></section>
 </main><SiteFooter/></>;
}

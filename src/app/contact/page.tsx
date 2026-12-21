import { CompanyProfileDownload } from "@/components/documents/company-profile-download";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { ContactForm } from "@/components/contact/contact-form";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SocialLinks } from "@/components/ui/social-links";
import { ButtonLink } from "@/components/ui/button-link";
import { photo } from "@/data/image-library";

export const metadata: Metadata = pageMetadata({ title: "Contact GreenSprout Hydroseeding Kenya", description: "Contact GreenSprout for hydroseeding, erosion control, lawn care and landscape projects in Kenya. Call 0700 355 113 or request a site assessment.", path: "/contact" });

export default function ContactPage() {
  return <><SiteHeader /><main className="contact-page">
    <section className="contact-banner">
      <Image src={photo.contactHero} alt="A lush, established lawn and landscaped residential grounds" fill priority sizes="100vw" />
      <div className="contact-banner-shade"/>
      <div className="page-shell contact-banner-content">
        <p className="eyebrow light">Contact GreenSprout</p>
        <h1>Let&apos;s grow something great.</h1>
        <p>From a new lawn to challenging slopes and large-scale land restoration, tell us what you have in mind. We&apos;ll help you find the right first step.</p>
        <div className="contact-banner-actions">
          <ButtonLink href="#enquiry" label="Tell us about your project" variant="light" />
          <Link href="#contact-methods">Ways to reach us <ArrowDown size={17}/></Link>
        </div>
      </div>
    </section>

    <section className="contact-options" id="contact-methods">
      <div className="page-shell">
        <div className="contact-section-heading"><div><p className="eyebrow">Get in touch</p><h2>Start the conversation.</h2></div><p>Choose the channel that suits you. Share your site location, photographs or project brief to help us understand your needs.</p></div>
        <div className="contact-option-grid">
          <Link className="contact-method contact-method-phone" href="tel:+254700355113"><span className="contact-method-icon"><Phone aria-hidden="true"/></span><ArrowUpRight className="contact-method-arrow" aria-hidden="true"/><span className="contact-method-label">Call us</span><strong>0700 355 113</strong><small>Speak directly with GreenSprout</small></Link>
          <Link className="contact-method contact-method-whatsapp" href="https://wa.me/254700355113"><span className="contact-method-icon"><FaWhatsapp aria-hidden="true"/></span><ArrowUpRight className="contact-method-arrow" aria-hidden="true"/><span className="contact-method-label">WhatsApp</span><strong>Start a chat</strong><small>Send site details and photographs</small></Link>
          <Link className="contact-method contact-method-email" href="mailto:greensprouthydroseedingltd@gmail.com"><span className="contact-method-icon"><Mail aria-hidden="true"/></span><ArrowUpRight className="contact-method-arrow" aria-hidden="true"/><span className="contact-method-label">Email us</span><strong>greensprouthydroseedingltd<wbr/>@gmail.com</strong><small>Suitable for briefs and documents</small></Link>
        </div>
        <div className="contact-social"><div><h2>Follow GreenSprout</h2><p>Stay connected for updates, landscape insights and specialist service information.</p></div><SocialLinks /></div>
      </div>
    </section>

    <section id="enquiry" className="enquiry-section">
      <div className="page-shell enquiry-grid">
        <div className="enquiry-intro">
          <p className="eyebrow">Project enquiry</p><h2>Tell us a little about the land.</h2><p>The most helpful starting information is:</p>
          <ul><li><MapPin/>Where the site is located</li><li><CheckCircle2/>Its approximate size</li><li><CheckCircle2/>The current condition of the ground</li><li><CheckCircle2/>What you want the finished site to achieve</li></ul>
          <p className="enquiry-assurance">If you are unsure about any of these details, send what you know. We can help identify the rest during the first discussion.</p>
          <figure className="contact-field-photo"><Image src={photo.projectCoordination} alt="Field assessment with soil sample collection and recording" fill sizes="(max-width:900px) 100vw, 35vw" /></figure>
        </div>
        <div className="contact-form-panel"><h2>Share your project details</h2><ContactForm /></div>
      </div>
    </section>

    <CompanyProfileDownload />
    <section className="contact-expect"><div className="page-shell"><div className="center-heading"><p className="eyebrow">What happens next?</p><h2>A clear first response—not a complicated sales process.</h2></div><div className="expect-steps"><article><span>1</span><h3>We review your enquiry</h3><p>We look at the location, site condition and result you need.</p></article><article><span>2</span><h3>We recommend a first step</h3><p>This may be a call, an on-site consultation or a technical site assessment.</p></article><article><span>3</span><h3>You receive a clear scope</h3><p>We explain what is included, the cost and anything paid separately.</p></article></div></div></section>
  </main><SiteFooter /></>;
}

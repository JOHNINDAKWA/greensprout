import { CompanyProfileDownload } from "@/components/documents/company-profile-download";
import { pageMetadata } from "@/lib/seo";
import { photo } from "@/data/image-library";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button-link";
import { services } from "@/data/services";

export const metadata: Metadata = pageMetadata({ title: "Hydroseeding & Landscaping Services in Kenya", description: "Explore hydroseeding, erosion control, lawn care, natural turf installation, revegetation and site assessment services from GreenSprout in Kenya.", path: "/services" });

export default function ServicesPage() {
  return <><SiteHeader/><main>
    <section className="services-hero"><Image src={photo.hydroHero} alt="Hydroseeding on prepared ground" fill priority sizes="100vw"/><div className="services-hero-shade"/><div className="page-shell services-hero-content"><p className="eyebrow light">GreenSprout services</p><h1>Hydroseeding, lawn care and specialist landscape services.</h1><p>Explore our services for greener landscapes, stable soils and healthier grounds.</p><a className="section-scroll-cue" href="#explore-services"><span>Scroll to explore services</span><span className="section-scroll-cue-arrow" aria-hidden="true">↓</span></a></div></section>
    <section id="explore-services" className="services-list"><div className="page-shell"><div className="center-heading"><p className="eyebrow">Available services</p><h2>Explore our landscaping and specialist services.</h2></div><div className="services-grid">{services.map((service)=><Link href={`/services/${service.slug}`} key={service.slug} className="services-grid-card"><Image src={service.heroImage} alt={service.name} fill sizes="(max-width:760px) 100vw, 33vw"/><div/><span>{service.name}</span><p>{service.short}</p><strong>Explore service <ArrowRight/></strong></Link>)}</div></div></section>
    <CompanyProfileDownload />
    <section className="service-choice"><div className="page-shell service-choice-grid"><div><p className="eyebrow light">Not sure where to begin?</p><h2>Book a site assessment first.</h2></div><div><p>We will inspect the land and explain the most suitable next step before you commit to a larger project.</p><ButtonLink href="/quote?service=site-assessment" label="Request a site assessment" variant="light"/></div></div></section>
  </main><SiteFooter/></>;
}

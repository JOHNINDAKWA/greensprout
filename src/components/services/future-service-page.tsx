import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button-link";
import type { Service } from "@/data/services";

export function FutureServicePage({ service }: { service: Service }) {
  return <><SiteHeader/><main className="future-page">
    <section className="future-hero"><Image src={service.heroImage} alt={`${service.name} landscape scene`} fill priority sizes="100vw"/><div className="future-hero-shade"/><div className="page-shell future-hero-inner"><span className="future-flag">GreenSprout service</span><h1>{service.name}</h1><p>{service.short}</p><ButtonLink href="/services" label="Explore current services" variant="light"/></div></section>
    <section className="future-body page-shell"><div><p className="eyebrow">Our approach</p><h2>About {service.name.toLowerCase()}.</h2><p>{service.definition}</p><p>We assess your site and recommend a suitable delivery scope based on the ground conditions and project requirements.</p><ButtonLink href={`/quote?service=${service.slug}`} label="Request a quotation"/></div><div className="future-body-image"><Image src={service.gallery[0]} alt={`${service.name} scene`} fill sizes="(max-width:850px) 100vw, 46vw"/></div></section>
    <section className="future-related"><div className="page-shell"><p className="eyebrow light">Available services</p><h2>Services available now.</h2><div><Link href="/services/sod-installation-landscaping">Sod Installation & Landscaping <ArrowRight/></Link><Link href="/services/lawn-care-maintenance">Lawn Care & Maintenance <ArrowRight/></Link><Link href="/services/site-assessment">Site assessment <ArrowRight/></Link></div></div></section>
  </main><SiteFooter/></>;
}

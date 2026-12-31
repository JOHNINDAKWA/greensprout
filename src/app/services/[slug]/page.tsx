import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ServiceShowcase, serviceVisual } from "@/components/services/service-showcase";
import { SpecialistService, specialistSlugs } from "@/components/services/specialist-service";
import { JsonLd } from "@/components/seo/json-ld";
import { serviceSeo } from "@/lib/seo-content";
import { breadcrumbs, serviceSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";
import { getService, services } from "@/data/services";

export function generateStaticParams(){return services.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const service=getService((await params).slug);
  return service?pageMetadata({title:serviceSeo[service.slug]?.title??`${service.name} in Kenya`,description:serviceSeo[service.slug]?.description??service.short,path:`/services/${service.slug}`,image:serviceVisual(service).image}):{};
}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){
  const service=getService((await params).slug);if(!service)notFound();
  return <><JsonLd data={serviceSchema(service)}/><JsonLd data={breadcrumbs([{name:"Services",path:"/services"},{name:service.name,path:`/services/${service.slug}`}])}/><SiteHeader/>{specialistSlugs.includes(service.slug)?<SpecialistService service={service}/>:<ServiceShowcase service={service}/>}<SiteFooter/></>;
}

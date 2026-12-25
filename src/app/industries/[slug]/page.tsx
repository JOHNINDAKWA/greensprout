import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { IndustryShowcase, industryVisual } from "@/components/services/industry-showcase";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";
import { industrySeo } from "@/lib/seo-content";
import { getIndustry, industries } from "@/data/industries";
export function generateStaticParams(){return industries.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const industry=getIndustry((await params).slug);return industry?pageMetadata({title:industrySeo[industry.slug]??industry.name,description:industry.short,path:`/industries/${industry.slug}`,image:industryVisual(industry).hero}):{};}
export default async function IndustryPage({params}:{params:Promise<{slug:string}>}){
 const industry=getIndustry((await params).slug);if(!industry)notFound();
 return <><JsonLd data={breadcrumbs([{name:"Industries",path:"/industries"},{name:industry.name,path:`/industries/${industry.slug}`}])}/><SiteHeader/><IndustryShowcase industry={industry}/><SiteFooter/></>;
}

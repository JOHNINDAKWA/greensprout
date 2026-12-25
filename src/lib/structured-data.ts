import { founder } from "@/data/founder";
import { absoluteUrl, BUSINESS_NAME, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo";
import { coreServices, type Service } from "@/data/services";
import { socialProfiles } from "@/data/site";
export const businessId = absoluteUrl("/#business");
const country = { "@type": "Country", name: "Kenya" };
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": businessId, name: BUSINESS_NAME, alternateName: SITE_NAME,
      url: absoluteUrl("/"), logo: absoluteUrl("/brand/greensprout-logo.png"), description: SITE_DESCRIPTION,
      telephone: "+254700355113", email: "greensprouthydroseedingltd@gmail.com", areaServed: country,
      sameAs: Object.values(socialProfiles),
      founder: { "@id": absoluteUrl(founder.path + "#person") },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Land and landscape services", itemListElement: coreServices.map(s => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": absoluteUrl(`/services/${s.slug}#service`), name: s.name, url: absoluteUrl(`/services/${s.slug}`) } })) } },
    { "@type": "WebSite", "@id": absoluteUrl("/#website"), url: absoluteUrl("/"), name: SITE_NAME, alternateName: BUSINESS_NAME, publisher: { "@id": businessId }, inLanguage: "en-KE" },
  ],
};
export function breadcrumbs(items: { name: string; path: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })) };
}
export function serviceSchema(s: Service) {
  return { "@context": "https://schema.org", "@type": "Service", "@id": absoluteUrl(`/services/${s.slug}#service`), name: s.name, serviceType: s.name, description: s.definition, url: absoluteUrl(`/services/${s.slug}`), image: absoluteUrl(s.heroImage), provider: { "@id": businessId }, areaServed: country };
}

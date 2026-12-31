export type NavChild = { title: string; description: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/services", children: [
    { title: "Hydroseeding", description: "A specialist method for large or difficult grass establishment.", href: "/services/hydroseeding" },
    { title: "Lawn Care & Maintenance", description: "Professional mowing for established lawns and larger grounds.", href: "/services/lawn-care-maintenance" },
    { title: "Sod Installation & Landscaping", description: "Traditional natural turf and prepared landscapes.", href: "/services/sod-installation-landscaping" },
    { title: "Erosion Control & Slope Protection", description: "Drainage, planting, soil protection and specialist retaining works where needed.", href: "/services/erosion-control" },
    { title: "Land rehabilitation", description: "Revegetation work on disturbed land.", href: "/services/land-rehabilitation" },
  ]},
  { label: "Industries", href: "/industries", children: [
    { title: "Property & hospitality", description: "Estates, resorts, schools and commercial landscapes.", href: "/industries/property-hospitality" },
    { title: "Infrastructure", description: "Roads, embankments and large-scale development sites.", href: "/industries/infrastructure" },
    { title: "Public sector", description: "Counties, institutions and community land programmes.", href: "/industries/public-sector" },
    { title: "Agriculture & conservation", description: "Soil protection, revegetation and resilient land use.", href: "/industries/agriculture-conservation" },
  ]},
  { label: "Consulting", href: "/consulting" },
  { label: "Guides & Advice", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Investors", href: "/investors" },
  { label: "Contact", href: "/contact" },
];

export const footerGroups = [
  { title: "What we do", links: ["Hydroseeding", "Lawn Care & Maintenance", "Sod Installation & Landscaping", "Erosion control", "Land rehabilitation"] },
  { title: "Consulting", links: ["Consultation", "Site assessment", "Bronze package", "Silver package", "Gold package"] },
  { title: "Explore", links: ["Home", "Industries", "Guides & Advice", "Get a quote", "About GreenSprout", "Meet our founder", "Company profile (PDF)", "Investors", "Contact"] },
];

// Official GreenSprout social profiles (not share-dialog URLs).
export const socialProfiles = {
  instagram: "https://www.instagram.com/greensprouthydroseeding/",
  linkedin: "https://www.linkedin.com/company/greensprout-hydroseeding-ltd/",
} as const;

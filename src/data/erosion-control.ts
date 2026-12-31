import { photo } from "@/data/image-library";

// Illustrative methods, not a scope, engineering design or stock guarantee.
const imageRoot = "/images/revamp-13";

export const erosionPhotos = {
  gabions: imageRoot + "/gabion-protection.webp",
  drains: imageRoot + "/stone-drainage.webp",
  vetiver: imageRoot + "/vetiver-hedges.webp",
  terraces: imageRoot + "/contour-terraces.webp",
  planting: imageRoot + "/grass-planting.webp",
} as const;

export const erosionMethods = [
  { title: "Stormwater drainage & stone lining", image: erosionPhotos.drains, alt: "Stone-lined open drain through grassy ground", copy: "Intercept and guide runoff away from vulnerable ground using suitable surface drains, stone pitching and protected outlets. The route, capacity and safe, authorised discharge point must be agreed before work.", suitable: "Compounds, access paths, farms and embankments", delivery: "Drainage contractor as required" },
  { title: "Vetiver & grass contour planting", image: erosionPhotos.vetiver, alt: "Established grass contour hedges separating cultivated plots", copy: "Establish vetiver hedges or other suitable grass strips to slow shallow runoff, trap sediment and protect stable soil. Grass selection and aftercare depend on local conditions.", suitable: "Stable slopes, farms and garden banks", delivery: "Planting and establishment" },
  { title: "Gabions & retaining works", image: erosionPhotos.gabions, alt: "Stepped stone-filled gabion baskets beside an exposed bank", copy: "Explore stone-filled gabions, toe protection or masonry retaining structures when the slope needs physical support. Qualified engineers assess the need and design; suitable civil contractors undertake structural work.", suitable: "Undercut banks and sites requiring engineered support", delivery: "Engineer and civil contractor coordination" },
  { title: "Terracing & slope reshaping", image: erosionPhotos.terraces, alt: "Terraced hillside farmland with planted contour edges", copy: "Where safe and appropriate, contour terraces, bunds or reshaping can reduce the uninterrupted slope length and create manageable planting areas. Excavation or regrading of unstable ground needs engineered assessment.", suitable: "Suitable hillside gardens, farms and estates", delivery: "Earthworks partner as required" },
  { title: "Mulch, mats & sediment management", image: photo.erosionMatting, alt: "Erosion-control matting covering exposed soil", copy: "Use suitable mulch or coir/jute blankets to shield prepared stable soil, and temporary sediment barriers or traps where appropriate. Temporary silt fences are for diffuse runoff, not concentrated channels. Mesh and mats depend on site needs and supplier availability.", suitable: "Bare ground awaiting vegetation or construction completion", delivery: "Surface protection and supplier coordination" },
  { title: "Grass establishment & hydroseeding", image: erosionPhotos.planting, alt: "Workers planting grass slips along contours of an exposed soil embankment", copy: "Once ground and runoff are suitable, use manual grass planting, appropriate seed, turf or hydroseeding where equipment and conditions permit. Hydroseeding is an optional planting method, not a structural repair.", suitable: "Stable exposed ground requiring continuous vegetation", delivery: "Vegetation establishment, method confirmed per site" },
] as const;

export const erosionFaq = [
  { question: "Can you help with steep residential compounds in Murang’a?", answer: "Yes, you can request an assessment in Murang’a and other parts of Kenya. We look at runoff, the ground, access and nearby structures before agreeing the scope. For unstable slopes or retaining works, specialist assessment and contractor availability must be confirmed." },
  { question: "Do I need hydroseeding to control erosion?", answer: "No. For a small or irregular site, grass slips, turf, appropriate mulch, drainage or other measures may be more practical. Hydroseeding alone cannot repair a failing embankment or solve concentrated runoff." },
  { question: "Do you install gabions and retaining walls?", answer: "We can assess the need and coordinate suitable qualified engineers and contractors for structural work. Engineering design, permits if required, installation responsibilities and costs are confirmed before construction." },
  { question: "Can you estimate costs before visiting?", answer: "Photos and approximate dimensions help us discuss options, but a construction quotation needs measurements, runoff assessment, access, materials and any specialist design. We do not give a fixed structural price from a photograph alone." },
  { question: "What if my slope is actively moving?", answer: "Cracking, new ground movement, leaning structures or sudden wet areas can indicate instability. Stay away from the affected slope, avoid digging or loading it, and seek prompt qualified engineering advice. If collapse appears imminent, keep people out and contact local emergency authorities." },
] as const;

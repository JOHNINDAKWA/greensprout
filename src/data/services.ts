import { photo } from "@/data/image-library";

export type Service = {
  slug: string;
  name: string;
  short: string;
  definition: string;
  explanation: string[];
  idealFor: string[];
  benefits: string[];
  process: { title: string; copy: string }[];
  heroImage: string;
  gallery: string[];
  idealImages: string[];
  processImages: string[];
};

export const services: Service[] = [
  {
    slug: "hydroseeding", name: "Hydroseeding", short: "A service for establishing grass with a sprayed mixture of seed, water and mulch.",
    definition: "Hydroseeding uses specialised equipment to spray a carefully prepared mixture onto the soil. The mulch helps hold moisture around the seed, supports germination and gives large or difficult areas more even coverage than planting by hand.",
    explanation: ["The mixture is prepared for the specific site rather than treated as a one-formula solution. We consider the intended use, local conditions, grass variety, soil condition and the amount of care the new lawn can receive.", "Once the ground is ready, the mixture is sprayed in an even layer. The mulch helps keep seed in contact with the soil and retain moisture during germination. With reliable watering and early care, the seed develops into a natural lawn rooted in the existing soil.", "Hydroseeding is especially useful where hand sowing would be slow or uneven, but it is not a shortcut around good preparation. Drainage, soil quality, watering and maintenance still determine the final result."],
    idealFor: ["New residential lawns", "Estates, schools and hotels", "Road verges and embankments", "Large commercial grounds", "Sloping or hard-to-reach areas", "Land that needs fast vegetation cover"],
    benefits: ["Faster coverage of large areas", "More even seed distribution", "Grass varieties selected for the site", "Mulch helps retain moisture", "Suitable for flat land and slopes", "Less labour than traditional hand seeding"],
    process: [{title:"Site visit",copy:"We inspect the soil, slope, drainage, access and size."},{title:"Soil preparation",copy:"The ground is cleared, loosened and improved where necessary."},{title:"Mix preparation",copy:"Seed, water, mulch, fertiliser and approved additives are mixed."},{title:"Application",copy:"The mixture is sprayed evenly over the prepared surface."},{title:"Watering",copy:"A watering schedule supports germination and early growth."},{title:"Follow-up",copy:"We review coverage and advise on mowing, feeding and repairs."}],
    heroImage: photo.hydroHero, gallery: [photo.hydroMachine, photo.hydroApplication, photo.hydroEarthworks, photo.hydroSlope],
    idealImages: [photo.landscapeEstate, photo.publicGrounds, photo.hydroSlope, photo.landscapeEstate, photo.hydroSlope, photo.roadsideRevegetation],
    processImages: [photo.agronomist, photo.soilPreparation, photo.hydroMachine, photo.hydroApplication, photo.aftercareIrrigation, photo.qualityInspection]
  },
  {
    slug: "lawn-care-maintenance", name: "Lawn Care & Maintenance", short: "Professional mowing and grass management for established lawns, estates and larger managed grounds.",
    definition: "Keep established lawns neat and usable with a site-specific mowing plan. We look at grass condition, obstacles, access and the finish you want before quoting.",
    explanation: ["The intended approach is a tractor with a rear-mounted, PTO-driven, three-point-hitch grooming mower. It gives a finish cut across open, accessible, established turf. Detailed edges, tight corners and difficult sections are planned separately.", "A rear-discharge deck spreads ordinary clippings behind the mower. It does not automatically collect them or perform a dedicated mulching pass. If collection, transport or disposal is required, we assess and quote that work separately.", "This service is for mowable grass. Dense brush, woody vegetation and rough construction sites need different equipment and a separate assessment. Equipment selection and site suitability are confirmed before booking."],
    idealFor: ["Large residential lawns", "Estates and compounds", "Schools and institutions", "Hospitality grounds", "Office campuses", "Regular lawn-care schedules"],
    benefits: ["Neat, even mowing", "Coverage for larger open lawns", "Clipping-handling options", "Attention to access and obstacles", "One-off or planned visits", "Clear site-based quotation"],
    process: [{title:"Tell us about the lawn",copy:"Share the location, area, photos and how often it is cut."},{title:"Assess access",copy:"We check slope, obstacles, grass height and equipment access."},{title:"Agree the finish",copy:"Choose mowing frequency and how clippings should be handled."},{title:"Mow",copy:"We cut suitable open grass and address agreed detail areas."},{title:"Tidy",copy:"We check edges and handle clippings as quoted."},{title:"Plan the next visit",copy:"We recommend a maintenance interval for the season."}],
    heroImage: photo.lawnHero, gallery: [photo.lawnDetail, photo.lawnMower, photo.lawnComparison, photo.lawnHero],
    idealImages: [photo.lawnComparison,photo.lawnHero,photo.lawnMower,photo.lawnHero,photo.lawnDetail,photo.lawnComparison],
    processImages: [photo.lawnComparison,photo.siteAssessment,photo.projectPlanning,photo.lawnHero,photo.lawnDetail,photo.lawnComparison]
  },
  {
    slug: "sod-installation-landscaping", name: "Sod Installation & Landscaping", short: "Traditional turf laying and practical landscape preparation for new lawns and refreshed outdoor spaces.",
    definition: "Sodding means laying grown natural turf onto correctly prepared soil. It creates visible green cover immediately, while the roots still need time, water and care to establish.",
    explanation: ["We begin with site levels, soil condition, drainage, sunlight and the way the space will be used. Clearing, grading, soil improvements and irrigation are specified where needed.", "Fresh turf is selected, supplied and laid with tight joins and a clean finish around paths and planting beds. The scope can also include straightforward landscape details agreed for the site.", "We explain the first watering and care period before handover. Lawn size, turf choice, access, ground work and aftercare all affect the final quotation."],
    idealFor: ["New home lawns", "Residential estates", "Hotel and hospitality gardens", "Schools and play areas", "Commercial courtyards", "Existing lawn renewal"],
    benefits: ["An immediately green finish", "Traditional natural turf", "Soil preparation included in the plan", "Defined edging and finishing", "Turf suited to site use", "Early establishment guidance"],
    process: [{title:"Assess the site",copy:"Check levels, soil, water, access and the intended use."},{title:"Plan the finish",copy:"Select turf, quantities, ground work and landscape details."},{title:"Prepare the ground",copy:"Clear, grade and improve soil as agreed."},{title:"Lay the sod",copy:"Fit fresh natural turf with tight joins and clean edges."},{title:"Water and settle",copy:"Start irrigation and protect the new surface."},{title:"Guide establishment",copy:"Explain early use, watering and the first mow."}],
    heroImage: photo.sodHero, gallery: [photo.sodDetail, photo.sodComparison, photo.sodHero],
    idealImages: [photo.sodComparison,photo.sodHero,photo.sodDetail,photo.sodHero,photo.sodComparison,photo.sodDetail],
    processImages: [photo.siteAssessment,photo.projectPlanning,photo.soilPreparation,photo.sodDetail,photo.aftercareIrrigation,photo.sodComparison]
  },
  {
    slug: "erosion-control", name: "Erosion Control & Slope Protection", short: "Practical soil protection for Kenyan homes, farms, estates and development sites: drainage, planting, surface protection and coordinated structural works where necessary.",
    definition: "Erosion control begins with understanding the water, soil and stability of the ground. We help select a practical mix of runoff management, ground cover and protective works that suits the site, its access and budget.",
    explanation: ["For stable ground, vegetation, grass contour strips, mulch and suitable erosion blankets can reduce surface soil loss. Concentrated water often needs appropriate drainage and a protected discharge point before planting.", "Where an embankment is undercut, steep or potentially unstable, grass is not a substitute for structural support. A qualified civil or geotechnical engineer must assess the need for drainage design, retaining structures or gabion protection, with civil works coordinated through suitable contractors.", "Hydroseeding is one possible vegetation method, not a requirement. Manual grass planting, turf or other appropriate vegetation can be better for small sites or difficult access."],
    idealFor: ["Hillside homes & residential compounds", "Farms and sloping gardens", "Estates, schools and institutions", "Access roads and private driveways", "Construction slopes and disturbed land", "Road embankments, subject to authority approval"],
    benefits: ["Address the causes of surface soil loss", "Reduce damaging runoff where feasible", "Protect prepared soil during establishment", "Combine locally obtainable materials and vegetation", "Plan specialist works where necessary", "Agree maintenance and follow-up"],
    process: [{title:"Assess the site",copy:"Review erosion, runoff, slope, access, boundaries and nearby structures."},{title:"Establish risk",copy:"Identify whether the problem is surface erosion or possible slope instability; refer structural risks for specialist assessment."},{title:"Agree the approach",copy:"Compare suitable methods, local material availability, contractor roles and estimated costs."},{title:"Manage water & ground",copy:"Arrange agreed drainage and any engineered protective works before planting."},{title:"Protect & establish",copy:"Apply the agreed surface protection and vegetation method when the ground is suitable."},{title:"Monitor & maintain",copy:"Agree inspections, establishment care and repairs after significant rainfall."}],
    heroImage: photo.erosionGabions, gallery: [photo.erosionRunoff, photo.erosionMatting, photo.roadsideRevegetation],
    idealImages: [photo.erosionRunoff, photo.hydroSlope, photo.publicGrounds, photo.roadsideRevegetation, photo.erosionMatting, photo.hydroSlope],
    processImages: [photo.siteAssessment, photo.grassSurvey, photo.projectPlanning, photo.soilPreparation, photo.erosionMatting, photo.qualityInspection]
  },
  {
    slug: "landscape-establishment", name: "Landscape establishment", short: "A coordinated approach to soil preparation, grass installation and early maintenance, combining our existing lawn and landscaping services.",
    definition: "Landscape establishment covers the practical work required to create a new green area—from understanding the intended use to soil preparation, grass selection, installation and early maintenance.",
    explanation: ["A successful landscape begins with how the space will be used. A family lawn, school field, hotel garden and commercial compound do not need the same grass, finish or maintenance plan.", "We connect the site assessment, soil preparation, species selection, quantities, installation and early care so the work follows one clear plan.", "This approach gives the client a landscape that looks considered, suits the site and has a realistic path to healthy establishment."],
    idealFor: ["Homes and estates", "Schools and institutions", "Hotels and resorts", "Office compounds", "Public recreation areas", "New developments"],
    benefits: ["A coordinated plan from soil to maintenance", "Grass suited to use and local conditions", "Clear quantities and budget", "Better early establishment", "Practical maintenance guidance", "One accountable support team"],
    process: [{title:"Brief",copy:"We agree on use, appearance, budget and timing."},{title:"Assess",copy:"We inspect soil, drainage, sunlight and access."},{title:"Plan",copy:"We prepare the method, quantities and work schedule."},{title:"Prepare",copy:"Ground and soil improvements are completed."},{title:"Establish",copy:"Grass and other agreed vegetation are installed."},{title:"Maintain",copy:"Watering, mowing and feeding are guided during establishment."}],
    heroImage: photo.landscapeEstate, gallery: [photo.soilPreparation, photo.landscapeEstate, photo.aftercareIrrigation],
    idealImages: [photo.landscapeEstate, photo.publicGrounds, photo.landscapeEstate, photo.landscapeEstate, photo.publicSector, photo.landscapeEstate],
    processImages: [photo.projectCoordination, photo.siteAssessment, photo.projectPlanning, photo.soilPreparation, photo.hydroApplication, photo.aftercareIrrigation]
  },
  {
    slug: "land-rehabilitation", name: "Land rehabilitation", short: "Large-site revegetation and rehabilitation services for disturbed land.",
    definition: "Land rehabilitation helps damaged ground recover enough structure, protection and vegetation to become stable and useful again. The response depends on why the land was disturbed and what it should support afterwards.",
    explanation: ["We first establish what damaged the land—such as construction, compaction, erosion, excavation or loss of topsoil—and what the restored site needs to become.", "The work can include reshaping, loosening compacted areas, rebuilding soil condition, managing water and establishing suitable vegetation in practical stages.", "Rehabilitation is measured by more than appearance. The restored surface should be safer, more stable and maintainable for its intended future use."],
    idealFor: ["Construction spoil areas", "Quarries and borrow pits", "Degraded public land", "Industrial sites", "Cleared or compacted ground", "Conservation and restoration work"],
    benefits: ["Returns protective vegetation cover", "Reduces dust and erosion", "Improves soil condition", "Supports safer site closure", "Creates a practical maintenance path", "Can be delivered in stages"],
    process: [{title:"Understand damage",copy:"We identify compaction, erosion and soil limitations."},{title:"Set an outcome",copy:"We agree on the future use and required vegetation."},{title:"Repair ground",copy:"Shaping and soil improvement are planned."},{title:"Select plants",copy:"Suitable grasses and other species are chosen."},{title:"Establish cover",copy:"The approved revegetation method is implemented."},{title:"Review recovery",copy:"Growth, erosion and maintenance needs are monitored."}],
    heroImage: photo.landRehabilitation, gallery: [photo.erosionRunoff, photo.landRehabilitation, photo.agricultureConservation],
    idealImages: [photo.landRehabilitation, photo.landRehabilitation, photo.agricultureConservation, photo.projectCoordination, photo.erosionRunoff, photo.agricultureConservation],
    processImages: [photo.erosionRunoff, photo.agronomist, photo.soilPreparation, photo.soilSample, photo.landRehabilitation, photo.qualityInspection]
  },
  {
    slug: "site-assessment", name: "Site assessment", short: "A technical visit that identifies the conditions, risks and information needed before choosing a solution.",
    definition: "A site assessment replaces assumptions with practical information. We look at the terrain, soil, drainage, access, current vegetation, approximate area and intended outcome, then explain what should happen next.",
    explanation: ["The visit gives us a reliable picture of the site before money is committed to materials or contractors. We listen to the client, walk the land and record the conditions that will influence delivery.", "We look for practical constraints such as poor access, steep slopes, compacted soil, drainage problems, unreliable water or a mismatch between the desired result and the available maintenance.", "You receive clear recommendations and next steps that can guide budgeting, technical planning and conversations with the people who will carry out the work."],
    idealFor: ["Clients unsure which service they need", "Large or complex sites", "Sloping land", "Projects preparing budgets", "Sites with previous establishment failure", "Contractors needing technical direction"],
    benefits: ["Clearer project decisions", "Early identification of site risks", "More accurate quantities and budget", "Reduced chance of choosing the wrong method", "A written basis for contractor discussions", "Defined next steps"],
    process: [{title:"Client brief",copy:"We understand the problem and expected result."},{title:"Site walk",copy:"We inspect terrain, soil, water and access."},{title:"Measurements",copy:"We record the approximate area and important levels."},{title:"Analysis",copy:"We compare suitable methods and constraints."},{title:"Recommendation",copy:"We explain the proposed solution and priorities."},{title:"Report",copy:"The agreed assessment output is shared with the client."}],
    heroImage: photo.siteAssessment, gallery: [photo.siteAssessment, photo.soilLaboratory, photo.waterAssessment],
    idealImages: [photo.siteAssessment, photo.siteAssessment, photo.erosionRunoff, photo.projectCoordination, photo.soilSample, photo.siteAssessment],
    processImages: [photo.projectCoordination, photo.waterAssessment, photo.grassSurvey, photo.soilLaboratory, photo.soilSample, photo.qualityInspection]
  },
  {
    slug: "project-support", name: "Project support", short: "Planning, coordination, supervision and quality checks that help landscape work follow the agreed plan.",
    definition: "GreenSprout can remain involved after the recommendation. We help organise the work, clarify responsibilities, coordinate suppliers or contractors, inspect progress and guide handover and early maintenance.",
    explanation: ["Project support closes the gap between a good recommendation and correct work on the ground. We define activities, responsibilities, quality expectations and the decisions needed from the client.", "During implementation, we coordinate the relevant parties, inspect important stages and flag problems while they can still be corrected.", "At completion, we help verify the agreed scope, record outstanding items and give the client a clear handover and maintenance direction."],
    idealFor: ["Clients without an internal technical team", "Commercial developments", "Schools and institutions", "County and public projects", "Multi-contractor projects", "Work needing independent quality checks"],
    benefits: ["Clear work plan and responsibilities", "Better communication between parties", "Problems identified earlier", "Progress and inspection records", "Quality checked against the agreed scope", "Organised handover and maintenance guidance"],
    process: [{title:"Confirm scope",copy:"We agree on our role and project deliverables."},{title:"Prepare plan",copy:"Activities, timing and responsibilities are set."},{title:"Coordinate",copy:"Suppliers, contractors and client decisions are aligned."},{title:"Supervise",copy:"Important work stages are inspected."},{title:"Report",copy:"Progress, risks and corrective actions are communicated."},{title:"Hand over",copy:"Final checks and maintenance guidance are completed."}],
    heroImage: photo.projectCoordination, gallery: [photo.projectCoordination, photo.qualityInspection, photo.publicGrounds],
    idealImages: [photo.projectCoordination, photo.projectCoordination, photo.publicGrounds, photo.publicSector, photo.qualityInspection, photo.qualityInspection],
    processImages: [photo.projectCoordination, photo.projectPlanning, photo.projectCoordination, photo.qualityInspection, photo.qualityInspection, photo.landscapeEstate]
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

// The five client-facing service categories. Supporting assessment and coordination
// routes remain accessible for consulting and existing links.
export const coreServices = services.filter(service => [
  "hydroseeding", "lawn-care-maintenance", "sod-installation-landscaping", "erosion-control", "land-rehabilitation",
].includes(service.slug));

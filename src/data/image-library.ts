// Representative imagery for GreenSprout services, including supplied reference photographs and illustrative scenes.
// Service images are not evidence of completed GreenSprout projects or actual staff. Founder portraits are supplied separately.
const root = "/images/phase7";
const field = "/images/field";
const refined = "/images/refined";
const founder = "/images/founder";

export const photo = {
  lawnHero: `${refined}/landscape-lawn.webp`,
  lawnDetail: "/images/lawn-services/lawn-detail.webp",
  lawnMower: `${refined}/lawn-maintenance-mower.webp`,
  lawnComparison: "/images/lawn-services/lawn-before-after.webp",
  sodHero: `${refined}/sod-installation-wide.webp`,
  sodDetail: `${refined}/sod-rolls-detail.webp`,
  sodComparison: "/images/lawn-services/sod-before-after.webp",
  hydroHero: `${field}/hydroseeding-roadside-wide.webp`,
  hydroMachine: `${field}/hydroseeding-roadside-reference.webp`,
  hydroApplication: `${refined}/residential-hydroseeding.webp`,
  hydroSlope: `${field}/vegetated-embankment.webp`,
  erosionRunoff: `${root}/erosion-runoff.webp`,
  erosionMatting: `${refined}/erosion-matting-installation.webp`,
  siteAssessment: `${refined}/field-assessment.webp`,
  soilSample: `${field}/soil-test-sample.webp`,
  soilPreparation: `${refined}/construction-site-prep.webp`,
  projectCoordination: `${field}/soil-field-sampling.webp`,
  projectPlanning: `${root}/project-planning.webp`,
  qualityInspection: `${root}/quality-inspection.webp`,
  landscapeEstate: `${field}/hospitality-landscape.webp`,
  landRehabilitation: `${field}/landscape-revegetation.webp`,
  aftercareIrrigation: `${root}/aftercare-irrigation.webp`,
  publicGrounds: `${root}/public-grounds.webp`,
  publicSector: `${root}/public-sector-landscape.webp`,
  roadsideRevegetation: `${field}/roadside-green-cover.webp`,
  agricultureConservation: `${field}/conservation-landscape.webp`,
  soilLaboratory: `${field}/soil-laboratory.webp`,
  grassSurvey: `${refined}/field-assessment.webp`,
  waterAssessment: `${field}/water-storage.webp`,
  aboutHero: `${refined}/about-nairobi-uhuru-park.webp`,
  investorHero: `${refined}/investor-isiolo-marsabit-highway.webp`,
  contactHero: `${refined}/landscape-lawn.webp`,
  hydroEarthworks: `${refined}/hydroseeding-red-soil.webp`,
  founderField: `${founder}/maggie-nyambura-field.webp`,
  founderPortrait: `${founder}/maggie-nyambura-portrait.webp`,
  founderStanding: `${founder}/maggie-nyambura-standing.webp`,
  founderReflection: `${founder}/maggie-nyambura-reflection.webp`,
} as const;

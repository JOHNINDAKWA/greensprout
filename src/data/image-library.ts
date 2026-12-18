// Representative imagery for GreenSprout services, including supplied reference photographs and illustrative scenes.
// These images are not evidence of completed GreenSprout projects or actual staff.
const root = "/images/phase7";
const field = "/images/field";

export const photo = {
  lawnHero: "/images/lawn-services/lawn-care-hero.webp",
  lawnDetail: "/images/lawn-services/lawn-detail.webp",
  lawnComparison: "/images/lawn-services/lawn-before-after.webp",
  sodHero: "/images/lawn-services/sod-installation-hero.webp",
  sodDetail: "/images/lawn-services/sod-detail.webp",
  sodComparison: "/images/lawn-services/sod-before-after.webp",
  hydroHero: `${field}/hydroseeding-roadside-wide.webp`,
  hydroMachine: `${field}/hydroseeding-roadside-reference.webp`,
  hydroApplication: `${field}/hydroseeding-roadside-wide.webp`,
  hydroSlope: `${field}/vegetated-embankment.webp`,
  erosionRunoff: `${root}/erosion-runoff.webp`,
  erosionMatting: `${root}/erosion-matting.webp`,
  siteAssessment: `${field}/soil-core-sampling.webp`,
  soilSample: `${field}/soil-test-sample.webp`,
  soilPreparation: `${root}/soil-preparation.webp`,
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
  grassSurvey: `${field}/grass-field-survey.webp`,
  waterAssessment: `${field}/water-storage.webp`,
} as const;

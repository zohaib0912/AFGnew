/** Local AFG photography from /public/images/Home. */
const home = (file: string) => `/images/Home/${file}`;

export const media = {
  hero: home("commercial.webp"),
  security: home("security.webp"),
  cleaning: home("soft-services.webp"),
  reception: home("soft-services.webp"),
  facilities: home("fm.webp"),
  commercial: home("commercial.webp"),
  healthcare: home("healthcare.webp"),
  education: home("education.webp"),
  logisticsIndustrial: home("fm.webp"),
  publicSector: home("public-sector.webp"),
  vacantProperty: home("property-management.webp"),
  dataCentres: home("technology.webp"),
  rail: home("public-sector.webp"),
  team: home("our-commitment.webp"),
  commitment: home("our-commitment.webp"),
  story: home("our-story.webp"),
  technology: home("technology.webp"),
  siteOperation: home("fm.webp"),
  approach: home("our-approach.webp"),
  careers: home("our-commitment.webp"),
  waterCompliance: home("water-compliance.webp"),
  hardFm: home("hard-fm.webp"),
  sustainability: home("sustainability-energy.webp"),
  securitySystems: home("cctv.webp"),
} as const;

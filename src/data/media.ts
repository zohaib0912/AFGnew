/** Local AFG photography from /public/images/Home. */
const home = (file: string) => `/images/Home/${file}`;

export const media = {
  hero: home("commercial.webp"),
  security: home("security.jpg"),
  cleaning: home("soft-services.jpg"),
  reception: home("soft-services.jpg"),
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
  story: home("our-story.jpg"),
  technology: home("technology.webp"),
  siteOperation: home("fm.webp"),
  approach: home("our-approach.webp"),
  careers: home("our-commitment.webp"),
  waterCompliance: home("water-compliance.webp"),
  hardFm: home("hard-fm.jpg"),
  sustainability: home("sustainability-energy.webp"),
  securitySystems: home("cctv.webp"),
} as const;

/** Alt text by image path. Describes the picture only; makes no claim about AFG staff or sites. */
export const mediaAlt: Record<string, string> = {
  [media.hero]: "Empty meeting room with glass walls in an office building",
  [media.facilities]: "Person in a high-visibility vest using a laptop beside building plans",
  [media.hardFm]: "Two people reviewing paperwork in an industrial building",
  [media.cleaning]: "Three people standing in a bright shared office",
  [media.waterCompliance]: "Gloved hands filling a glass beaker from a steel water tank",
  [media.vacantProperty]: "Set of keys being handed over above a desk with property papers",
  [media.sustainability]: "Person in a hard hat standing in front of a row of wind turbines",
  [media.security]: "Three people in work clothing, hard hats and masks outside an industrial site",
  [media.securitySystems]: "CCTV cameras fixed to the outside of a glass building",
  [media.story]: "Woman with folded arms standing outside a glass office building",
  [media.approach]: "Two people going through documents at a desk",
  [media.commitment]: "Four people working around two laptops in an office at night",
  [media.technology]: "People working with screens and a tablet in a control room",
  [media.publicSector]: "People walking past the entrance of a modern public building",
  [media.healthcare]: "Medical staff talking in a waiting area",
  [media.education]: "Person writing in a notebook beside a laptop",
};

import { serviceMedia } from "@/data/services/service-media";

const images = {
  commercial: serviceMedia.cleaning.offerings.commercial,
  industrial: serviceMedia.cleaning.offerings.industrial,
  residential: serviceMedia.cleaning.offerings.residential,
  deepClean: serviceMedia.cleaning.offerings.deepClean,
  office: serviceMedia.cleaning.offerings.commercial,
  carpet: serviceMedia.cleaning.offerings.deepClean,
  window: serviceMedia.cleaning.offerings.deepClean,
  janitorial: serviceMedia.cleaning.offerings.commercial,
  school: serviceMedia.cleaning.sectors.education,
  restaurant: serviceMedia.cleaning.offerings.commercial,
  factory: serviceMedia.cleaning.offerings.industrial,
  warehouse: serviceMedia.cleaning.offerings.industrial,
  machinery: serviceMedia.cleaning.offerings.industrial,
  floor: serviceMedia.cleaning.offerings.deepClean,
  hazardous: serviceMedia.cleaning.offerings.industrial,
  duct: serviceMedia.cleaning.offerings.deepClean,
  manned: serviceMedia.security.mannedGuarding,
  patrol: serviceMedia.security.mobilePatrols,
  cctv: serviceMedia.security.remoteMonitoringAlt,
  specialized: serviceMedia.security.specializedSolutions,
  event: serviceMedia.security.specializedQuickResponse,
  construction: serviceMedia.sectors.construction,
  retail: serviceMedia.sectors.retail,
  canine: serviceMedia.security.manGuardingAlt,
  luxury: serviceMedia.concierge.offerings.luxury,
  personal: serviceMedia.concierge.offerings.personal,
  corporate: serviceMedia.concierge.offerings.corporate,
  travel: serviceMedia.concierge.offerings.travel,
  team: serviceMedia.concierge.whyChoose.secondary,
} as const;

export const offeringImageBySlug: Record<string, string> = {
  "commercial-cleaning": images.commercial,
  "industrial-cleaning": images.industrial,
  "residential-cleaning": images.residential,
  "one-deep-cleaning": images.deepClean,
  "office-cleaning-services": images.office,
  "carpet-cleaning-services": images.carpet,
  "window-cleaning-service-uk": images.window,
  "janitorial-cleaning-services-uk": images.janitorial,
  "school-cleaning": images.school,
  "restaurant-cleaning-services-uk": images.restaurant,
  "factory-cleaning-service-uk": images.factory,
  "warehouse-cleaning-service-uk": images.warehouse,
  "machinery-cleaning-uk": images.machinery,
  "industrial-floor-cleaning-services-uk": images.floor,
  "hazardous-waste-cleaning-services-uk": images.hazardous,
  "air-duct-cleaning-services": images.duct,
  "manned-guarding": images.manned,
  "mobile-patrols": images.patrol,
  "remote-monitoring": images.cctv,
  "specialized-security-solutions": images.specialized,
  "luxury-concierge": images.luxury,
  "personal-concierge": images.personal,
  "corporate-concierge": images.corporate,
  "travel-concierge": images.travel,
};

const categoryPools: Record<string, string[]> = {
  cleaning: [
    images.commercial,
    images.industrial,
    images.residential,
    images.deepClean,
    images.office,
    images.carpet,
  ],
  security: [
    images.manned,
    images.patrol,
    images.cctv,
    images.specialized,
    images.event,
    images.construction,
  ],
  concierge: [
    images.luxury,
    images.personal,
    images.corporate,
    images.travel,
    images.team,
    images.corporate,
  ],
};

const titleKeywords: [RegExp, string][] = [
  [/office/i, images.office],
  [/carpet/i, images.carpet],
  [/window/i, images.window],
  [/janitorial|school/i, images.school],
  [/restaurant/i, images.restaurant],
  [/factory/i, images.factory],
  [/warehouse/i, images.warehouse],
  [/machinery/i, images.machinery],
  [/floor/i, images.floor],
  [/hazardous|waste/i, images.hazardous],
  [/duct|air/i, images.duct],
  [/event/i, images.event],
  [/construction/i, images.construction],
  [/retail/i, images.retail],
  [/canine|dog/i, images.canine],
  [/patrol|mobile/i, images.patrol],
  [/cctv|monitor|alarm|network|fire/i, images.cctv],
  [/guard|access|site/i, images.manned],
  [/corporate|executive|business/i, images.corporate],
  [/travel|hotel|itinerary|destination|vip/i, images.travel],
  [/luxury|lifestyle|shopping|dining|spa|wellness/i, images.luxury],
  [/personal|family|errand|assistant/i, images.personal],
  [/commercial|kitchen|clinical|graffiti|pressure/i, images.commercial],
  [/industrial|energy|data center|government|transport/i, images.specialized],
  [/residential|tenancy|airbnb|eco/i, images.residential],
  [/deep|sanitary|mat/i, images.deepClean],
];

export function getOfferingImage(
  offering: { slug?: string; title: string; image?: string },
  planKey: string,
  index: number
): string {
  if (offering.image) return offering.image;
  if (offering.slug && offeringImageBySlug[offering.slug]) {
    return offeringImageBySlug[offering.slug];
  }

  for (const [pattern, image] of titleKeywords) {
    if (pattern.test(offering.title)) return image;
  }

  const pool = categoryPools[planKey] ?? categoryPools.cleaning;
  return pool[index % pool.length];
}

export const whyChooseImages: Record<string, string> = {
  cleaning: serviceMedia.cleaning.whyChoose.partner,
  security: serviceMedia.security.peaceOfMind,
  concierge: serviceMedia.concierge.whyChoose.partner,
};

export const whyChooseImageSets: Record<string, [string, string, string]> = {
  cleaning: [
    serviceMedia.cleaning.whyChoose.partner,
    serviceMedia.cleaning.whyChoose.neatClean,
    serviceMedia.cleaning.whyChoose.siaApproved,
  ],
  security: [
    serviceMedia.security.peaceOfMind,
    serviceMedia.security.siaApproved,
    serviceMedia.facilitiesPartner,
  ],
  concierge: [
    serviceMedia.concierge.whyChoose.partner,
    serviceMedia.concierge.whyChoose.secondary,
    serviceMedia.concierge.whyChoose.siaApproved,
  ],
};
